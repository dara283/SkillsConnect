<template>
  <section class="section">
    <div class="container">
      <!-- Top search -->
<div class="search-bar mb-4">
  <form class="row g-2 align-items-end" @submit.prevent="search">
    <div class="col-12 col-md-6">
      <label class="form-label">Find jobs or services</label>
      <input v-model="q" type="text" class="form-control" placeholder="e.g. Tutoring, CV, Painting…">
    </div>
    <div class="col-6 col-md-3">
      <label class="form-label">Type</label>
      <select v-model="t" class="form-select">
        <option value="">All types</option>
        <option value="paid">Paid</option>
        <option value="swap">Skill Swap</option>
      </select>
    </div>
    <div class="col-6 col-md-3">
      <button class="btn-accent w-100">Search</button>
    </div>
  </form>
</div>



<!-- Job list -->
<div class="job-list">
  <div v-for="item in items" :key="item.id" class="job-row">
    <div class="job-left">
      <h3 class="job-title">{{ item.title }}</h3>
      <div class="job-meta">
        <span class="badge-type">{{ item.listing_type === 'paid' ? 'Paid' : 'Skill Swap' }}</span>
        <span>{{ item.location || 'Remote' }}</span>
        <span>Posted {{ friendlyDate(item.created_at) }}</span>
      </div>
    </div>
<div class="job-actions">
  <RouterLink
    :to="{ name:'listing', params:{ id:item.id } }"
    class="link-inline link-viewmore"
  >
    View more
  </RouterLink>


</div>


  </div>
</div>



    </div>
  </section>
</template>

<script setup>
import { onMounted, ref, computed } from 'vue'
import { useListingsStore } from '../stores/listings'
import { useAuthStore } from '../stores/auth'
const store = useListingsStore()
const auth = useAuthStore()
const user = computed(()=>auth.user)

const q = ref(''); const t = ref('')
const items = computed(() => store.items)

function search(){ store.fetch({ q:q.value, type:t.value }) }
function friendlyDate(iso){
  if(!iso) return 'recently'
  const d = new Date(iso)
  return d.toLocaleDateString()
}

onMounted(async ()=>{ await store.fetch() })
</script>
