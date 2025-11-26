<!-- src/pages/Profile.vue -->
<template>
  <section class="section">
    <div class="container">
      <!-- Header row -->
      <div class="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h1 class="h4 mb-1">Your Profile</h1>
          <p class="text-muted mb-0">Update your info so people can reach you.</p>
        </div>
        <RouterLink to="/my-posts" class="btn-accent">
          My Posts Analytics
        </RouterLink>
      </div>

      <!-- Guard: must be logged in -->
      <div v-if="!user" class="alert alert-warning">
        You need to log in to view your profile.
      </div>

      <div v-else class="row g-4">
        <!-- Profile form -->
        <div class="col-lg-6">
          <div class="form-card">
            <h2 class="h5 mb-3">Profile details</h2>
            <form @submit.prevent="saveProfile" class="form">
              <div class="mb-3">
                <label class="form-label">Full Name</label>
                <input v-model.trim="fullName" class="form-control" placeholder="Your full name" required />
              </div>

              <div class="mb-3">
                <label class="form-label">Location</label>
                <input v-model.trim="location" class="form-control" placeholder="Cape Town / Online" />
              </div>

              <div class="mb-3">
                <label class="form-label">Role</label>
                <select v-model="role" class="form-select">
                  <option value="both">Both</option>
                  <option value="seeker">Seeker</option>
                  <option value="provider">Provider</option>
                </select>
              </div>

              <div class="d-flex align-items-center gap-2">
                <button class="btn-brand" :disabled="saving">
                  {{ saving ? 'Saving…' : 'Save Profile' }}
                </button>
                <span class="text-muted small" v-if="statusMsg">{{ statusMsg }}</span>
              </div>
            </form>
          </div>
        </div>

        <!-- My listings -->
        <div class="col-lg-6">
          <div class="form-card">
            <h2 class="h5 mb-1">My Listings</h2>
            <p v-if="loadingListings" class="text-muted mb-3">Loading your listings…</p>
            <p v-else-if="myListings.length === 0" class="text-muted mb-3">You haven’t posted any listings yet.</p>

            <ul v-else class="list-unstyled m-0 p-0 d-flex flex-column gap-2">
              <li v-for="item in myListings" :key="item.id" class="listing-row d-flex justify-content-between align-items-center p-3">
                <div class="info">
                  <strong class="d-block">{{ item.title }}</strong>
                  <small class="text-muted">
                    {{ item.location || 'Online' }} ·
                    {{ item.listing_type === 'paid' ? 'Paid' : 'Skill Swap' }}
                  </small>
                </div>
                <div class="d-flex align-items-center gap-2">
                  <span class="badge" :class="item.is_active ? 'on' : 'off'">
                    {{ item.is_active ? 'Active' : 'Inactive' }}
                  </span>
                  <button
                    class="btn-text"
                    @click="toggleListingActive(item)"
                    :disabled="togglingId===item.id"
                  >
                    {{ togglingId===item.id ? 'Updating…' : (item.is_active ? 'Deactivate' : 'Activate') }}
                  </button>
                </div>
              </li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { supabase } from '../supabaseClient'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const user = computed(() => auth.user)

const fullName = ref('')
const location = ref('')
const role = ref('both')
const saving = ref(false)
const statusMsg = ref('')

const myListings = ref([])
const loadingListings = ref(false)
const togglingId = ref(null)

async function loadProfile() {
  if (!user.value) return
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.value.id)
    .single()

  if (error && error.code !== 'PGRST116') {
    console.error('Profile fetch error:', error)
    return
  }

  if (!data) {
    const stub = {
      id: user.value.id,
      full_name: user.value.email?.split('@')[0] || 'New User',
      role: 'both'
    }
    const { error: upErr } = await supabase.from('profiles').upsert(stub)
    if (upErr) console.error('Profile upsert error:', upErr)
    fullName.value = stub.full_name
    role.value = stub.role
    location.value = ''
  } else {
    fullName.value = data.full_name || ''
    role.value = data.role || 'both'
    location.value = data.location || ''
  }
}

async function saveProfile() {
  if (!user.value) return
  saving.value = true
  statusMsg.value = ''
  const { error } = await supabase
    .from('profiles')
    .upsert({
      id: user.value.id,
      full_name: fullName.value,
      location: location.value,
      role: role.value
    })
  saving.value = false
  statusMsg.value = error ? 'Save failed. Try again.' : 'Profile saved.'
  if (error) console.error('Profile save error:', error)
}

async function loadMyListings() {
  if (!user.value) return
  loadingListings.value = true
  const { data, error } = await supabase
    .from('listings')
    .select('id,title,listing_type,location,is_active,created_at')
    .eq('user_id', user.value.id)
    .order('created_at', { ascending: false })
  loadingListings.value = false
  if (error) {
    console.error('My listings error:', error)
    myListings.value = []
  } else {
    myListings.value = data || []
  }
}

async function toggleListingActive(item) {
  togglingId.value = item.id
  const { data, error } = await supabase
    .from('listings')
    .update({ is_active: !item.is_active })
    .eq('id', item.id)
    .select('id,is_active')
    .single()
  togglingId.value = null
  if (error) {
    console.error('Toggle listing error:', error)
    return
  }
  item.is_active = data.is_active
}

onMounted(async () => {
  if (auth.user === null && !auth.loading) {
    await auth.init()
  }
  await loadProfile()
  await loadMyListings()
})
</script>

<style scoped>
/* Use global container spacing; don't override .container here */

/* Form card/list card spacing is handled by your global .form-card */

.listing-row {
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--white);
}

/* badges for active/inactive */
.badge {
  font-size: .8rem;
  padding: .25rem .5rem;
  border-radius: 9999px;
  border: 1px solid transparent;
}
.badge.on  { background: #E6F6EA; color: #14532d; border-color: #b8e6c4; }
.badge.off { background: #F4F4F5; color: #444;    border-color: #e4e4e7; }

/* subtle text button used for "Activate/Deactivate" */
.btn-text {
  background: transparent;
  border: 0;
  color: var(--charcoal);
  font-weight: 600;
  padding: .25rem .4rem;
}
.btn-text:hover { text-decoration: underline; }

/* brand + accent button classes come from your global CSS:
   .btn-brand (green), .btn-accent (blue)
*/
</style>
