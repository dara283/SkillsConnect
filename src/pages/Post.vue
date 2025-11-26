<template>
  <section class="section">
    <div class="container" style="max-width: 760px;">
      <div class="form-card">
        <h1 class="h4 mb-1">Post a job or service</h1>
        <p class="text-muted mb-3">Describe what you need or what you offer.</p>

        <form @submit.prevent="save">
          <div class="mb-3">
            <label class="form-label">Title</label>
            <input v-model.trim="title" class="form-control" placeholder="e.g. Grade 10 Maths Tutor" required>
          </div>

          <div class="row g-3">
            <div class="col-md-6">
              <label class="form-label">Type</label>
              <select v-model="listing_type" class="form-select" required>
                <option value="paid">Paid</option>
                <option value="swap">Skill Swap</option>
              </select>
            </div>
            <div class="col-md-6">
              <label class="form-label">Location</label>
              <input v-model.trim="location" class="form-control" placeholder="Cape Town / Remote">
            </div>

                      <div class="mb-3">
            <label class="form-label">Description</label>
            <textarea v-model.trim="description" class="form-control" rows="5" placeholder="" required></textarea>
          </div>
          </div>

          <div class="d-flex gap-2 mt-4">
            <button class="btn-brand" type="submit">Publish</button>
            <RouterLink to="/browse" class="btn-text">Cancel</RouterLink>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { supabase } from '../supabaseClient'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()

const title = ref('')
const description = ref('')
const listing_type = ref('paid')
const location = ref('')

async function save(){
  if(!auth.user){ router.push({ name:'login', query:{ redirect:'/post' } }); return }
  const { error } = await supabase
    .from('listings')
    .insert([{ user_id: auth.user.id, title: title.value, description: description.value, listing_type: listing_type.value, location: location.value }])
  if (error){ window.$toast?.error('Failed to publish'); return }
  window.$toast?.success('Listing published')
  router.push('/browse')
}
</script>
