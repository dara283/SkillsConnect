import { defineStore } from 'pinia';
import { supabase } from '../supabaseClient';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,        // supabase auth user
    profile: null,     // public profile row
    loading: false,
    error: null,
  }),
  actions: {
    async init() {
      this.loading = true;
      const { data: { user } } = await supabase.auth.getUser();
      this.user = user || null;
      if (this.user) await this.fetchProfile();
      this.loading = false;

      supabase.auth.onAuthStateChange(async (_event, session) => {
        this.user = session?.user || null;
        if (this.user) await this.fetchProfile();
        else this.profile = null;
      });
    },
    async fetchProfile() {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', this.user.id)
        .single();
      if (!data) {
        // create stub profile
        await supabase.from('profiles').insert({ id: this.user.id, full_name: this.user.email.split('@')[0] });
        this.profile = { id: this.user.id, full_name: this.user.email.split('@')[0] };
      } else {
        this.profile = data;
      }
      if (error) this.error = error.message;
    },
    async signup({ email, password, full_name, location }) {
      this.error = null;
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) { this.error = error.message; return false; }
      // after sign up, user must confirm email (depends on supabase settings).
      // For demo: if user exists immediately, set profile:
      if (data.user) {
        await supabase.from('profiles').upsert({
          id: data.user.id, full_name, location, role: 'both'
        });
      }
      this.user = data.user;
      await this.fetchProfile();
      return true;
    },
// src/stores/auth.js
async login(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
  if (error) {
    console.error('Login error:', error) // <— see exact message in console
    return { error }
  }
  this.user = data.user
  return { data }
},

    async logout() {
      await supabase.auth.signOut();
      this.user = null;
      this.profile = null;
    }
  }
});
