<template>
  <section class="section">
    <div class="container" style="max-width: 520px;">
      <div class="card p-4">
        <h1 class="h3 mb-2 text-center">Welcome back</h1>
        <p class="text-muted text-center mb-4">Log in to continue</p>

        <form @submit.prevent="submit">
          <div class="mb-3">
            <label class="form-label">Email</label>
            <input
              v-model.trim="email"
              type="email"
              class="form-control"
              autocomplete="email"
              required
            >
          </div>

          <div class="mb-3">
            <label class="form-label">Password</label>
            <input
              v-model="password"
              type="password"
              class="form-control"
              autocomplete="current-password"
              required
            >
          </div>

          <button
            type="submit"
            class="btn-brand w-100"
            :disabled="submitting"
          >
            {{ submitting ? 'Logging in…' : 'Log in' }}
          </button>
        </form>

        <div class="text-center mt-3">
          <RouterLink class="btn-text" to="/signup">New here? Create an account</RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const router = useRouter()
const route = useRoute()

const email = ref('')
const password = ref('')
const submitting = ref(false)

async function submit () {
  if (submitting.value) return
  submitting.value = true
  try {
// Login.vue submit()
const { error } = await auth.login(email.value, password.value)
if (error) {
  window.$toast?.error(error.message || 'Login failed')  // shows “Invalid login credentials” or “Email not confirmed”
  return
}

    window.$toast?.success('Logged in')
    // redirect back where user wanted to go, or to /browse
    router.push(route.query.redirect || '/browse')
  } catch (e) {
    console.error(e)
    window.$toast?.error('Something went wrong')
  } finally {
    submitting.value = false
  }
}
</script>
