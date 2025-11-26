<template>
  <section class="section">
    <div class="container">
      <h1 class="h3 mb-3">Ratings & Reviews</h1>
      <p class="text-muted">Feedback helps users build trust after each exchange.</p>

      <div class="row g-4 mt-1">
        <div class="col-lg-8">
          <div class="card p-3">
            <div v-if="reviews.length === 0" class="text-muted">No reviews yet.</div>
            <div v-else class="list-group list-group-flush">
              <div v-for="r in reviews" :key="r.id" class="list-group-item">
                <div class="d-flex justify-content-between">
                  <div>
                    <strong>⭐ {{ r.rating }}/5</strong>
                    <div class="small text-muted">Listing #{{ r.listing_id }} · {{ r.created_at?.slice(0,10) }}</div>
                  </div>
                  <div class="small text-muted">User: {{ r.target_user_id?.slice(0,8) }}</div>
                </div>
                <p class="mb-0 mt-2">{{ r.comment }}</p>
              </div>
            </div>
          </div>
        </div>

        <div class="col-lg-4">
          <div class="card p-3">
            <h5>Add a Review</h5>
            <form @submit.prevent="submitReview">
              <div class="mb-2">
                <label class="form-label">Listing ID</label>
                <input v-model.number="listingId" type="number" class="form-control" required>
              </div>
              <div class="mb-2">
                <label class="form-label">Target User ID</label>
                <input v-model="targetId" class="form-control" placeholder="UUID" required>
              </div>
              <div class="mb-2">
                <label class="form-label">Rating</label>
                <select v-model.number="rating" class="form-select">
                  <option v-for="n in 5" :key="n" :value="n">{{ n }}</option>
                </select>
              </div>
              <div class="mb-2">
                <label class="form-label">Comment</label>
                <textarea v-model="comment" class="form-control" rows="3"></textarea>
              </div>
              <button class="btn btn-brand w-100">Submit</button>
            </form>
          </div>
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

const reviews = ref([])
const listingId = ref(1)
const targetId = ref('')
const rating = ref(5)
const comment = ref('')

onMounted(async ()=>{
  const { data } = await supabase.from('reviews').select('*').order('created_at', { ascending:false })
  reviews.value = data || []
})

async function submitReview(){
  if(!auth.user){ alert('Login required'); return }
  const { error } = await supabase.from('reviews').insert({
    listing_id: listingId.value,
    author_user_id: auth.user.id,
    target_user_id: targetId.value,
    rating: rating.value,
    comment: comment.value
  })
  if(error){ alert('Could not add review'); return }
  alert('Review added')
  const { data } = await supabase.from('reviews').select('*').order('created_at', { ascending:false })
  reviews.value = data || []
}
</script>
