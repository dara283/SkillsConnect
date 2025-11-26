<template>
  <section class="section">
    <div class="container" v-if="listing">
      <div class="row g-4">
        <div class="col-lg-8">
          <div class="card p-4">
            <h1 class="h3">{{ listing.title }}</h1>
            <div class="mb-2">
              <span class="badge" :style="{background:'#2E8B57',color:'#fff',borderRadius:'8px'}">
                {{ listing.listing_type === 'paid' ? 'Paid' : 'Skill Swap' }}
              </span>
              <span class="small text-muted ms-2"> {{ listing.location || 'Online' }}</span>
            </div>
            <p class="mt-3">{{ listing.description }}</p>
          </div>

          <div class="card p-4 mt-3">
            <h5 class="mb-3">What you’ll do</h5>
            <ul class="mb-0">
              <li v-for="(pt, i) in details.tasks" :key="i">{{ pt }}</li>
            </ul>
          </div>

          <div class="card p-4 mt-3">
            <h5 class="mb-3">Requirements</h5>
            <ul class="mb-0">
              <li v-for="(pt, i) in details.reqs" :key="i">{{ pt }}</li>
            </ul>
          </div>

          <div class="card p-4 mt-3">
            <h5 class="mb-2">Compensation</h5>
            <p class="mb-0">{{ details.comp }}</p>
          </div>

          <div class="card p-4 mt-3">
            <h5 class="mb-2">About the poster</h5>
            <p class="mb-0">{{ details.poster }}</p>
          </div>
        </div>

        <div class="col-lg-4">
          <div class="card p-4 position-sticky" style="top:6rem">
            <h5>Contact</h5>
            <p class="text-muted small mb-3">Start a conversation with the poster.</p>
<button class="btn-accent w-100" @click="contact">Message</button>

          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useListingsStore } from '../stores/listings'
import { useAuthStore } from '../stores/auth'
import { useChatStore } from '../stores/chat'
import { supabase } from '../supabaseClient'

const route = useRoute(); const router = useRouter()
const listings = useListingsStore(); const auth = useAuthStore(); const chat = useChatStore()
const listing = ref(null)
const details = ref({ tasks:[], reqs:[], comp:'', poster:'' })



// Simple demo content for 1–15
const extraById = {
  1:{ tasks:['Discuss brand direction','Deliver 2–3 logo concepts','Provide final files (PNG/SVG)'],
      reqs:['Basic design skills','Portfolio or examples','Reliable communication'],
      comp:'Fixed rate or skill swap (agree in chat).',
      poster:'Community-focused NGO based in CBD.' },
  2:{ tasks:['Review current CV','Rewrite for clarity','Export to PDF'],
      reqs:['Good English writing','Basic formatting'],
      comp:'Paid per document.',
      poster:'Career helper offering entry-level support.' },
  // ...add simple variations for ids 3–15
}
function fillDetails(id){
  const base = {
    tasks:['Discuss scope','Agree on timeline','Deliver clearly defined output'],
    reqs:['Reliable, respectful communication','Keep agreements'],
    comp: listing.value?.listing_type==='paid' ? 'Paid per task.' : 'Skill for skill (swap).',
    poster:'Local community member using SkillsConnect CPT.'
  }
  details.value = Object.assign(base, extraById[id] || {})
}

onMounted(async ()=>{
  listing.value = await listings.getOne(Number(route.params.id))
  if (listing.value?.id){
    await supabase.from('listings')
      .update({ views_count: (listing.value.views_count || 0) + 1 })
      .eq('id', listing.value.id)
    fillDetails(listing.value.id)
  }
})

async function contact(){
  if(!auth.user){ router.push({ name:'login', query:{ redirect:`/listing/${route.params.id}` } }); return; }
  const convo = await chat.startConversation({
    listing_id: listing.value.id,
    starter_user_id: auth.user.id,
    other_user_id: listing.value.user_id
  })
  router.push({ name:'messages', query:{ c: convo.id }})
}
</script>
