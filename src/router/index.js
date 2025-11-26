import { createRouter, createWebHistory } from 'vue-router';

import Home from '../pages/Home.vue';
import Browse from '../pages/Browse.vue';
import Listing from '../pages/Listing.vue';
import Post from '../pages/Post.vue';
import Login from '../pages/Login.vue';
import Signup from '../pages/Signup.vue';
import Messages from '../pages/Messages.vue';
import Profile from '../pages/Profile.vue';
import Reviews from '../pages/Reviews.vue';
import About from '../pages/About.vue';
import Contact from '../pages/Contact.vue';
import MyPosts from '../pages/MyPosts.vue';

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/browse', name: 'browse', component: Browse },
  { path: '/listing/:id', name: 'listing', component: () => import('../pages/Listing.vue') },
  { path: '/post', name: 'post', component: Post, meta: { requireAuth: true } },
  { path: '/messages', name: 'messages', component: Messages, meta: { requireAuth: true } },
  { path: '/profile', name: 'profile', component: Profile, meta: { requireAuth: true } },
  { path: '/reviews', name: 'reviews', component: Reviews },
  { path: '/about', name: 'about', component: About },
  { path: '/login', name: 'login', component: Login },
  { path: '/signup', name: 'signup', component: Signup },
  { path: '/contact', name: 'contact', component: Contact },
  { path: '/my-posts', name: 'my-posts', component: MyPosts, meta: { requireAuth: true } },
  { path: '/post', name: 'post', component: Post, meta: { requireAuth: true } },
{ path: '/messages', name: 'messages', component: Messages, meta: { requireAuth: true } },
{ path: '/profile', name: 'profile', component: Profile, meta: { requireAuth: true } },

];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 })
});

export default router;

import { useAuthStore } from '../stores/auth';

router.beforeEach(async (to) => {
  const auth = useAuthStore()
  if (auth.user === null && !auth.loading) await auth.init()

  if (to.meta?.requireAuth && !auth.user) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
})

