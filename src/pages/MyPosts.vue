<template>
  <section class="section">
    <div class="container">
      <div class="d-flex align-items-center justify-content-between mb-3">
        <div>
          <h1 class="h3 mb-0">My Posts</h1>
          <small class="text-muted">Quick analytics for your listings</small>
        </div>
        <RouterLink to="/post" class="btn btn-brand">
          <i class="bi bi-plus-lg me-1"></i> New Post
        </RouterLink>
      </div>

      <div class="card p-0 overflow-hidden">
        <div class="table-responsive">
          <table class="table align-middle mb-0">
            <thead class="table-light">
              <tr>
                <th>Title</th>
                <th class="text-nowrap">Type</th>
                <th class="text-nowrap">Views</th>
                <th class="text-nowrap">Conversations</th>
                <th class="text-nowrap">Last Message</th>
                <th class="text-nowrap">Status</th>
                <th class="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in rows" :key="row.id">
                <td>
                  <RouterLink :to="{name:'listing', params:{id:row.id}}" class="fw-semibold text-decoration-none">
                    {{ row.title }}
                  </RouterLink>
                  <div class="small text-muted text-truncate" style="max-width:420px">
                    {{ row.description }}
                  </div>
                </td>
                <td>
                  <span class="badge badge-soft">
                    {{ row.listing_type === 'paid' ? 'Paid' : 'Skill Swap' }}
                  </span>
                </td>
                <td>{{ row.views_count ?? 0 }}</td>
                <td>{{ row.convo_count }}</td>
                <td class="text-nowrap">{{ row.last_msg_at ? row.last_msg_at.slice(0,16).replace('T',' ') : '—' }}</td>
                <td>
                  <span class="badge" :class="row.is_active ? 'bg-success' : 'bg-secondary'">
                    {{ row.is_active ? 'Active' : 'Inactive' }}
                  </span>
                </td>
                <td class="text-end">
                  <button class="btn btn-sm btn-ghost me-1" @click="toggle(row)" :disabled="busy===row.id">
                    <i class="bi" :class="row.is_active ? 'bi-pause' : 'bi-play'"></i>
                    {{ row.is_active ? 'Deactivate' : 'Activate' }}
                  </button>
                  <RouterLink :to="{name:'listing', params:{id:row.id}}" class="btn btn-sm btn-ghost">
                    <i class="bi bi-eye"></i> View
                  </RouterLink>
                </td>
              </tr>

              <tr v-if="rows.length===0">
                <td colspan="7" class="text-center text-muted py-4">You haven’t posted any listings yet.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { supabase } from '../supabaseClient'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const rows = ref([])
const busy = ref(null)

async function load(){
  if(!auth.user) return
  // 1) get my listings
  const { data: listings, error } = await supabase
    .from('listings')
    .select('id,title,description,listing_type,is_active,views_count,created_at')
    .eq('user_id', auth.user.id)
    .order('created_at', { ascending:false })
  if (error){ console.error(error); return }

  // 2) for each listing, compute convo_count + last_msg_at (N+1 OK for small sets)
  const withMetrics = []
  for (const l of (listings||[])) {
    let convo_count = 0
    let last_msg_at = null
    const { data: convos } = await supabase
      .from('conversations')
      .select('id, created_at')
      .eq('listing_id', l.id)
    if (Array.isArray(convos) && convos.length) {
      convo_count = convos.length
      // find last message time across conversations
      let latest = null
      for (const c of convos) {
        const { data: last } = await supabase
          .from('messages')
          .select('created_at')
          .eq('conversation_id', c.id)
          .order('created_at', { ascending:false })
          .limit(1)
          .maybeSingle()
        if (last?.created_at) {
          if (!latest || new Date(last.created_at) > new Date(latest)) latest = last.created_at
        }
      }
      last_msg_at = latest
    }
    withMetrics.push({ ...l, convo_count, last_msg_at })
  }
  rows.value = withMetrics
}

async function toggle(row){
  busy.value = row.id
  const { data, error } = await supabase
    .from('listings')
    .update({ is_active: !row.is_active })
    .eq('id', row.id)
    .select('id,is_active')
    .single()
  busy.value = null
  if (error){ window.$toast.error('Update failed'); return }
  row.is_active = data.is_active
  window.$toast.success(row.is_active ? 'Listing activated' : 'Listing deactivated')
}

onMounted(async ()=>{
  if (auth.user === null && !auth.loading) await auth.init()
  await load()
})
</script>
