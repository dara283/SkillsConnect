<script setup>
import { onMounted} from 'vue'
import AppNav from './components/AppNav.vue'
import AppFooter from './components/AppFooter.vue'
import { useAuthStore } from './stores/auth'

const auth = useAuthStore()
onMounted(() => auth.init())
</script>

<template>
  <AppNav />
  <router-view />
  <AppFooter />
</template>