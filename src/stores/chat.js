import { defineStore } from 'pinia';
import { supabase } from '../supabaseClient';

export const useChatStore = defineStore('chat', {
  state: () => ({
    conversations: [],   // { id, listing_id, starter_user_id, other_user_id }
    messages: {},        // { [conversation_id]: [{...}] }
    activeId: null,
    sub: null
  }),
  actions: {
    async fetchConversations(userId) {
      const { data, error } = await supabase
        .from('conversations')
        .select('*')
        .or(`starter_user_id.eq.${userId},other_user_id.eq.${userId}`)
        .order('created_at', { ascending: false });
      if (!error) this.conversations = data || [];
    },
    async open(conversationId) {
      this.activeId = conversationId;
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .eq('conversation_id', conversationId)
        .order('created_at', { ascending: true });
      if (!error) this.messages[conversationId] = data || [];

      // Realtime subscription per conversation
      if (this.sub) await supabase.removeChannel(this.sub);
      this.sub = supabase
        .channel(`messages-${conversationId}`)
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages', filter: `conversation_id=eq.${conversationId}` },
          payload => {
            this.messages[conversationId] = [...(this.messages[conversationId]||[]), payload.new];
          })
        .subscribe();
    },
    async startConversation({ listing_id = null, starter_user_id, other_user_id }) {
      // try get existing (unique enforced)
      const { data, error } = await supabase
        .from('conversations')
        .insert({ listing_id, starter_user_id, other_user_id })
        .select()
        .single();
      // If unique violation, fetch existing
      if (error && !String(error.message).includes('duplicate')) throw error;
      if (error && String(error.message).includes('duplicate')) {
        const { data: found } = await supabase
          .from('conversations')
          .select('*')
          .or(`and(listing_id.eq.${listing_id||0},starter_user_id.eq.${starter_user_id},other_user_id.eq.${other_user_id}),and(listing_id.eq.${listing_id||0},starter_user_id.eq.${other_user_id},other_user_id.eq.${starter_user_id})`)
          .limit(1)
          .maybeSingle();
        return found;
      }
      // push and return new
      this.conversations.unshift(data);
      return data;
    },
    async sendMessage({ conversation_id, sender_user_id, body }) {
      const { data, error } = await supabase.from('messages').insert({ conversation_id, sender_user_id, body }).select().single();
      if (error) throw error;
      this.messages[conversation_id] = [...(this.messages[conversation_id]||[]), data];
      return data;
    }
  }
});
