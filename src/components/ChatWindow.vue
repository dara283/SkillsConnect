<template>
  <div class="chat-window">
    <div class="chat-head"><strong>{{ title }}</strong></div>
    <div class="chat-body" ref="body">
      <div v-for="m in msgs" :key="m.id" :class="['msg', m.sender_user_id === userId ? 'sent' : 'recv']">
        {{ m.body }}
      </div>
    </div>
    <div class="chat-input">
      <input v-model="text" @keydown.enter.prevent="send" placeholder="Type a message…">
      <button class="btn btn-primary" @click="send">Send</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onUpdated, computed } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useChatStore } from '../stores/chat';

const props = defineProps({ conversationId: Number, title: String });
const auth = useAuthStore();
const chat = useChatStore();

const text = ref('');
const body = ref(null);
const userId = computed(() => auth.user?.id);
const msgs = computed(() => chat.messages[props.conversationId] || []);

onUpdated(()=>{ if(body.value) body.value.scrollTop = body.value.scrollHeight; });

async function send(){
  const t = text.value.trim();
  if(!t) return;
  await chat.sendMessage({ conversation_id: props.conversationId, sender_user_id: userId.value, body: t });
  text.value = '';
}
</script>

<style scoped>
.chat-window{ display:flex; flex-direction:column; height:70vh; background:#fff; border-radius:12px; }
.chat-head{ padding:1rem; border-bottom:1px solid #eee; }
.chat-body{ flex:1; overflow:auto; display:flex; flex-direction:column; gap:.5rem; padding:1rem; }
.msg{ max-width:70%; padding:.6rem .9rem; border-radius:12px; }
.msg.sent{ align-self:flex-end; background:var(--green, #A8D5A2); color:#000; }
.msg.recv{ align-self:flex-start; background:#F2F2F2; }
.chat-input{ display:flex; gap:.5rem; padding:1rem; border-top:1px solid #eee; background:#F9F9F9; border-radius:0 0 12px 12px; }
</style>
