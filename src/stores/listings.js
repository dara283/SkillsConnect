import { defineStore } from 'pinia';
import { supabase } from '../supabaseClient';

export const useListingsStore = defineStore('listings', {
  state: () => ({
    items: [],
    loading: false,
    error: null
  }),
  actions: {
    async fetch({ q = '', type = '' } = {}) {
      this.loading = true; this.error = null;
      let query = supabase.from('listings').select('id,title,description,listing_type,location,user_id,created_at,is_active')
        .eq('is_active', true).order('created_at', { ascending: false }).limit(30);

      if (type) query = query.eq('listing_type', type);
      if (q)    query = query.ilike('title', `%${q}%`); // simple filter; extend to description if you want

      const { data, error } = await query;
      this.items = data || [];
      if (error) this.error = error.message;
      this.loading = false;
    },
    async getOne(id) {
      const { data, error } = await supabase.from('listings').select('*').eq('id', id).single();
      if (error) throw error;
      return data;
    },
    async create({ title, description, listing_type, location, user_id }) {
      const { data, error } = await supabase.from('listings').insert({ title, description, listing_type, location, user_id }).select().single();
      if (error) throw error;
      this.items.unshift(data);
      return data;
    }
  }
});
