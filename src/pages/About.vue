<template>
    <div
      style="background:url('/src/assets/about-hero.jpg') center/cover no-repeat; 
             min-height:220px; 
             border-bottom:1px solid #e5e7eb;">
    </div>


  <section class="about-section">
    <div class="container">
      <h1>About SkillsConnect CPT</h1>

      <p class="intro">
        SkillsConnect CPT is a community-driven work exchange platform designed to reduce unemployment
        and unproductivity in Cape Town. Our goal is to help people turn their skills into opportunities -
        whether through paid jobs or direct skill swaps.
      </p>

      <div class="mission-vision">
        <div class="card">
          <h2>Our Mission</h2>
          <p>
            To empower individuals in Cape Town by creating new pathways for work, growth, and connection.
            We believe that everyone has a skill to offer - and with the right platform, those skills can
            help build stronger, more sustainable communities.
          </p>
        </div>

        <div class="card">
          <h2>Our Vision</h2>
          <p>
            To see a city where no skill goes to waste. We aim to create a digital space where people can
            collaborate, trade services, and find meaningful opportunities that move them forward.
          </p>
        </div>
      </div>

      <div class="values">
        <h2>Our Values</h2>
        <ul>
          <li><strong>Empowerment</strong> - Helping people unlock their full potential.</li>
          <li><strong>Community</strong> - Building trust and connections between users.</li>
          <li><strong>Accessibility</strong> - Keeping our platform open and easy to use.</li>
          <li><strong>Integrity</strong> - Promoting fair, transparent, and respectful exchanges.</li>
        </ul>
      </div>
</div>
</section>
      <div class="contact-section">
        <h2>Get in Touch</h2>
        <p>Have questions or want to partner with us? Reach out to the SkillsConnect CPT team!</p>
        <a href="/contact" class="btn-primary">Contact Us</a>
      </div>
</template>

<script setup>
// none for now
</script>

<style scoped>
.about-section {
  padding: 3rem 1rem;
  background: var(--white);
  color: var(--dark);
}

/* Removed restrictive max-width so it matches the rest of your site */
.container {
  width: 100%;
  max-width: 1200px;
  margin: 0.2;
}

h1, h2 {
  color: var(--dark-charcoal, #2B2B2B);
  font-family: 'Poppins', sans-serif;
}

p, li {
  font-family: 'Open Sans', sans-serif;
  line-height: 1.6;
  color: var(--soft-grey, #555);
}

.intro {
  font-size: 1.1rem;
  margin: 1.5rem 0;
}

.mission-vision {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 1.5rem;
  margin: 2rem 0;
}

.card {
  background: var(--light-grey, #ededed);
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 3px 6px rgba(0,0,0,0.05);
}

.values ul {
  list-style: none;
  padding-left: 0;
  margin: 1.5rem 0;
}

.values li {
  margin: 0.75rem 0;
  background: var(--red, #a52b22);
  padding: 0.75rem 1rem;
  border-radius: 8px;
  color: #fff;
}

.contact-section {
  text-align: center;
  margin-top: 3rem;
}

.btn-primary {
  background: var(--green, #1a4e30);
  color: #fff;
  border-radius: 9999px;
  padding: 0.75rem 1.25rem;
  text-decoration: none;
  font-weight: bold;
}

.btn-primary:hover {
  background: #8ecb8a;
}
</style>
