import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import About from '../pages/About.vue'
import BookSearch from '@/components/BookSearch.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/about', component: About }
  {path: '/bookdsearch', component:BookSearch}
]

export default createRouter({
  history: createWebHistory(),
  routes
})