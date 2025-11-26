<template>
  <!-- HERO -->
  <section class="hero hero--image">
    <div class="hero__overlay"></div>
    <div class="container text-center hero__content">
      <h1 class="display-6 fw-bold text-white mb-1">Find Work, Trade Skills, Grow Together</h1>
      <p class="lead mb-3">Paid jobs or skill-swaps built for Cape Town’s communities.</p>

      <div class="d-flex justify-content-center gap-2">
        <RouterLink to="/browse" class="btn-white">Browse Listings</RouterLink>
        <RouterLink to="/post" class="btn-accent">Post a Job</RouterLink>
      </div>
    </div>
  </section>

  <!-- FEATURES -->
  <section class="section">
    <div class="container">
      <div class="row g-4">
        <div class="col-md-4">
          <div class="card p-4 h-100">
            <h3 class="h5">Browse Jobs & Services</h3>
            <p class="text-muted mb-0">Find paid work or offer your skills in a fair, simple way.</p>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card p-4 h-100">
            <h3 class="h5">Post in Minutes</h3>
            <p class="text-muted mb-0">Create a listing with title, description, location, and type (paid/swap).</p>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card p-4 h-100">
            <h3 class="h5">Message & Build Trust</h3>
            <p class="text-muted mb-0">Chat in-site and leave ratings after each exchange.</p>
          </div>
        </div>
      </div>

      <!-- STATS (exactly 3, aligned) -->
      <div class="row g-4 mt-2">
        <div class="col-md-4 col-6 text-center">
          <h2 class="fw-bold">15+</h2>
          <div class="text-muted">Live Listings</div>
        </div>
        <div class="col-md-4 col-6 text-center">
          <h2 class="fw-bold">Realtime</h2>
          <div class="text-muted">Chat</div>
        </div>
        <div class="col-md-4 col-6 text-center">
          <h2 class="fw-bold">RLS</h2>
          <div class="text-muted">Secure Access</div>
        </div>
      </div>
    </div> <!-- ✅ close .container properly -->
  </section>

</template>
