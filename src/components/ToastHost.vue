<template>
  <div class="toast-container position-fixed top-0 end-0 p-3" style="z-index: 1080">
    <div v-for="t in toasts" :key="t.id" class="toast align-items-center show mb-2 round-12 shadow-sm"
         :class="t.variant ? 'text-bg-'+t.variant : 'bg-white border'">
      <div class="d-flex">
        <div class="toast-body">{{ t.message }}</div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" @click="dismiss(t.id)"></button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const toasts = ref([])
let id = 1

function push(message, { variant='success', timeout=3000 } = {}) {
  const tid = id++
  toasts.value.push({ id: tid, message, variant })
  if (timeout) setTimeout(()=> dismiss(tid), timeout)
}
function dismiss(tid){ toasts.value = toasts.value.filter(t=>t.id!==tid) }

// expose a global event bus
window.$toast = {
  success: (msg)=>push(msg,{variant:'success'}),
  info:    (msg)=>push(msg,{variant:'info'}),
  warn:    (msg)=>push(msg,{variant:'warning'}),
  error:   (msg)=>push(msg,{variant:'danger'}),
}
</script>
