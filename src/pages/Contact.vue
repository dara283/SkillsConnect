<template>
  <section class="section">
    <div class="container">
      <h1 class="h3 mb-3">Contact Us</h1>
      <p class="text-muted">Questions, partnerships, or feedback? We’d love to hear from you.</p>

      <div class="row g-4 mt-1">
        <div class="col-lg-6">
          <div class="card p-4 h-100">
            <h5>Send a Message</h5>
            <form @submit.prevent="submit">
              <div class="mb-2">
                <label class="form-label">Your Name</label>
                <input v-model="name" class="form-control" required>
              </div>
              <div class="mb-2">
                <label class="form-label">Email</label>
                <input v-model="email" type="email" class="form-control" required>
              </div>
              <div class="mb-2">
                <label class="form-label">Message</label>
                <textarea v-model="message" class="form-control" rows="5" required></textarea>
              </div>
              <button class="btn btn-brand">Send</button>
            </form>
          </div>
        </div>
        <div class="col-lg-6">
          <div class="card p-4 h-100">
            <h5>Other Ways to Reach Us</h5>
            <ul class="list-unstyled">
              <li><strong>Email:</strong> team@skillsconnect.cpt</li>
              <li><strong>Location:</strong> Cape Town, South Africa</li>
            </ul>
            <div class="mt-3">
              <div class="rounded-3" style="background:#e9ecef;height:220px;display:flex;align-items:center;justify-content:center;">Map placeholder</div>
              <p class="small text-muted mt-2 mb-0">We operate primarily online and within Cape Town communities.</p>
            </div>
          </div>
        </div>
      </div>

      <div class="card p-4 mt-4">
        <h5>FAQ</h5>
        <div class="accordion" id="faq">
          <div class="accordion-item">
            <h2 class="accordion-header"><button class="accordion-button" data-bs-toggle="collapse" data-bs-target="#q1">Is SkillsConnect free?</button></h2>
            <div id="q1" class="accordion-collapse collapse show" data-bs-parent="#faq">
              <div class="accordion-body">Yes — browsing, posting, and messaging are free.</div>
            </div>
          </div>
          <div class="accordion-item">
            <h2 class="accordion-header"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#q2">How do skill swaps work?</button></h2>
            <div id="q2" class="accordion-collapse collapse" data-bs-parent="#faq">
              <div class="accordion-body">Agree on the trade via chat. After the exchange, leave a rating.</div>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
const name = ref(''); const email = ref(''); const message = ref('')
function submit(){ alert('Thanks! We received your message. (Hook up email later)') }
</script>
