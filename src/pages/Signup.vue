<template>
  <section class="section">
    <div class="container" style="max-width: 560px;">
      <div class="card p-4">
        <h1 class="h3 mb-2 text-center">Create your account</h1>
        <p class="text-muted text-center mb-4">Join SkillsConnect CPT</p>

        <form @submit.prevent="submit">
          <div class="mb-3">
            <label class="form-label">Full Name</label>
            <input
              v-model.trim="name"
              class="form-control"
              placeholder="Your name"
              required
            >
          </div>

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
              autocomplete="new-password"
              minlength="6"
              required
            >
            <small class="text-muted">Use at least 6 characters.</small>
          </div>

          <button
            type="submit"
            class="btn-brand w-100"
            :disabled="submitting"
          >
            {{ submitting ? 'Creating account…' : 'Sign Up' }}
          </button>
        </form>

        <div class="text-center mt-3">
          <RouterLink class="btn-text" to="/login">Already have an account? Log in</RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { supabase } from '../supabaseClient'

const auth = useAuthStore()
const router = useRouter()

const name = ref('')
const email = ref('')
const password = ref('')
const submitting = ref(false)

async function submit () {
  if (submitting.value) return
  if (!email.value || !password.value || !name.value) {
    window.$toast?.error?.('Please fill in all fields')
    return
  }
  submitting.value = true
  try {
    // 1) Create auth user
    const { data, error } = await auth.signup(email.value, password.value)
    if (error) {
      window.$toast?.error(error.message || 'Sign up failed')
      return
    }

    // 2) If email confirmations are OFF, session is available immediately
    const { data: getUser } = await supabase.auth.getUser()
    const authedUser = getUser?.user

    if (authedUser?.id) {
      // 3) Create profile row (requires correct RLS policy)
      const { error: upErr } = await supabase
        .from('profiles')
        .upsert({ id: authedUser.id, full_name: name.value })
      if (upErr) {
        console.error('Profile upsert error:', upErr)
        window.$toast?.warn?.('Account created, but profile save failed. You can update it later.')
      }
      window.$toast?.success?.('Account created')
      router.push('/browse')
    } else {
      // 4) If confirmations are ON, no session yet
      window.$toast?.info?.('Check your email to confirm your account, then log in.')
    }
  } catch (e) {
    console.error(e)
    window.$toast?.error?.('Something went wrong')
  } finally {
    submitting.value = false
  }
}
</script>
