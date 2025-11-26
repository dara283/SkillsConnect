<template>
  <footer class="footer pt-5 pb-4 mt-5">
    <div class="container">
      <div class="row g-4">
        <!-- Brand and subscribe -->
        <div class="col-md-4">
          <h5 class="fw-bold text-white">SkillsConnect CPT</h5>
          <p class="footer-text">
            Find work, trade skills, and grow together - Cape Town’s community-driven platform.
          </p>
          <form class="d-flex gap-2 mt-3" @submit.prevent="subscribe">
            <input
              type="email"
              class="form-control footer-input"
              placeholder="Your email for updates"
              required
            />
            <button class="btn-subscribe">Subscribe</button>
          </form>
        </div>

        <!-- Explore -->
        <div class="col-6 col-md-2">
          <h6 class="footer-title">Explore</h6>
          <ul class="list-unstyled footer-links">
            <li><RouterLink to="/browse">Find Jobs</RouterLink></li>
            <li><RouterLink to="/post">Post a Job</RouterLink></li>
            <li><RouterLink to="/about">About</RouterLink></li>
          </ul>
        </div>

        <!-- Support -->
        <div class="col-6 col-md-2">
          <h6 class="footer-title">Support</h6>
          <ul class="list-unstyled footer-links">
            <li><RouterLink to="/contact">Contact</RouterLink></li>
            <li><RouterLink to="/reviews">Ratings & Reviews</RouterLink></li>
            <li><a href="#">Help Centre</a></li>
          </ul>
        </div>

        <!-- Why SkillsConnect -->
        <div class="col-md-4">
          <h6 class="footer-title">Why SkillsConnect?</h6>
          <ul class="list-unstyled footer-links small">
            <li><RouterLink to="/browse">Find active listings</RouterLink></li>
            <li><RouterLink to="/post">Post a job/service</RouterLink></li>
            <li><RouterLink to="/reviews">Ratings & reviews</RouterLink></li>
            <li><RouterLink to="/about">Our mission</RouterLink></li>
          </ul>
        </div>
      </div>

      <!-- Bottom bar -->
      <div
        class="d-flex flex-column flex-md-row justify-content-between align-items-center border-top border-light pt-3 mt-4 small text-white-50"
      >
        <span>© {{ new Date().getFullYear() }} SkillsConnect CPT</span>
        <span>
          <a href="#" class="text-white-50 text-decoration-none">Privacy</a> ·
          <a href="#" class="text-white-50 text-decoration-none">Terms</a>
        </span>
      </div>
    </div>
  </footer>
</template>

<script setup>
function subscribe() {
  window.$toast?.success?.('Thanks for subscribing!');
}
</script>
