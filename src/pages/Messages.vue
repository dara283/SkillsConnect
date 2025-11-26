<template>
  <section class="section">
    <div class="container">
      <div class="row g-4">
        <aside class="col-lg-4">
          <div class="card p-3">
            <h5>Conversations</h5>
            <ul class="list-group list-group-flush">
              <li v-for="c in chat.conversations" :key="c.id"
                  class="list-group-item d-flex justify-content-between align-items-center"
                  :class="{ active: c.id === chat.activeId }"
                  style="cursor:pointer"
                  @click="open(c.id)">
                {{ short(c) }}
                <span class="badge rounded-pill bg-light text-dark">chat</span>
              </li>
            </ul>
          </div>
        </aside>

        <main class="col-lg-8">
          <div v-if="chat.activeId" class="card p-0 overflow-hidden">
            <div class="p-3 border-bottom"><strong>{{ title }}</strong></div>
            <div class="p-3" style="height:55vh; overflow:auto;">
              <div v-for="m in msgs" :key="m.id" :class="['msg', m.sender_user_id === userId ? 'sent':'recv']">{{ m.body }}</div>
            </div>
            <div class="p-3 bg-light d-flex gap-2">
              <input v-model="text" class="form-control" placeholder="Type a message…"
                     @keydown.enter.prevent="send"/>
              <button class="btn btn-brand" @click="send">Send</button>
            </div>
          </div>
          <div v-else class="card p-5 text-center text-muted">Select a conversation</div>
        </main>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useChatStore } from '../stores/chat'
import { useRoute } from 'vue-router'

const auth = useAuthStore(); const chat = useChatStore(); const route = useRoute()
const userId = computed(()=>auth.user?.id)
const msgs = computed(()=> chat.messages[chat.activeId] || [])
const text = ref('')

const title = computed(()=>{
  const c = chat.conversations.find(x=>x.id===chat.activeId)
  if(!c) return 'Conversation'
  const other = (c.starter_user_id === auth.user.id) ? c.other_user_id : c.starter_user_id
  return `Chat with ${other.slice(0,8)}`
})
function short(c){
  const other = (c.starter_user_id === auth.user.id) ? c.other_user_id : c.starter_user_id
  return other.slice(0,8)
}
async function open(id){ await chat.open(id) }
async function send(){
  const t = text.value.trim(); if(!t) return
  await chat.sendMessage({ conversation_id: chat.activeId, sender_user_id: userId.value, body: t })
  text.value=''
}
onMounted(async ()=>{
  await chat.fetchConversations(auth.user.id)
  const c = Number(route.query.c); if(c) await chat.open(c)
})
</script>
