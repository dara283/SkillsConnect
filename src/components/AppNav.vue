<template>
  <nav class="navbar navbar-expand-lg bg-white sticky-top border-bottom">
    <div class="container">
      <!-- Brand -->
      <RouterLink class="navbar-brand" to="/">
        <img :src="logo" alt="SkillsConnect CPT" />
      </RouterLink>

      <!-- Collapse button -->
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#mainNav"
        aria-controls="mainNav"
        aria-expanded="false"
        aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>

      <!-- Links -->
      <div class="collapse navbar-collapse" id="mainNav">
        <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-1">
          <!-- Always visible -->
          <li class="nav-item">
            <RouterLink class="nav-link" to="/browse">Find Jobs</RouterLink>
          </li>

          <!-- Only when LOGGED OUT -->
          <template v-if="!user">
            <li class="nav-item"><RouterLink class="nav-link" to="/about">About</RouterLink></li>
            <li class="nav-item"><RouterLink class="nav-link" to="/contact">Contact</RouterLink></li>
          </template>

          <!-- Only when LOGGED IN -->
          <template v-if="user">
            <li class="nav-item"><RouterLink class="nav-link" to="/post">Post Job</RouterLink></li>
            <li class="nav-item"><RouterLink class="nav-link" to="/messages">Messages</RouterLink></li>
            <li class="nav-item"><RouterLink class="nav-link" to="/profile">Profile</RouterLink></li>
          </template>

          <!-- Auth controls -->
          <template v-if="!user">
            <li class="nav-item"><RouterLink class="btn-text" to="/signup">Sign Up</RouterLink></li>
            <li class="nav-item"><RouterLink class="btn-brand ms-lg-2" to="/login">Login</RouterLink></li>
          </template>
          <template v-if="user">
            <li class="nav-item ms-lg-2">
              <button class="btn-darksolid" @click="logout">Log out</button>
            </li>
          </template>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { computed, onMounted, onUnmounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import logo from '../assets/logonobg.png'

const auth = useAuthStore()
const user = computed(() => auth.user)

async function logout () {
  await auth.logout()
  window.$toast?.info?.('Logged out')
}

/* Optional: subtle shadow on scroll */
onMounted(() => {
  const nav = document.querySelector('.navbar')
  const onScroll = () => {
    if (window.scrollY > 40) nav?.classList.add('shadow-sm')
    else nav?.classList.remove('shadow-sm')
  }
  window.addEventListener('scroll', onScroll)
  onUnmounted(() => window.removeEventListener('scroll', onScroll))
})
</script>
