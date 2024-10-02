import { createRouter, createWebHistory } from 'vue-router'

import Home from './views/Home.vue'
import Books from './views/Books.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/books', name: 'books', component: Books }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
