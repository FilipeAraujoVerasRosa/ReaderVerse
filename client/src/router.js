import { createRouter, createWebHistory } from 'vue-router'

import Home from './views/Home.vue'
import Books from './views/Books.vue'
import Authors from './views/Authors.vue'
import SignUp from './views/SignUp.vue'
import BookLists from './views/BookLists.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/books', name: 'books', component: Books },
  { path: '/authors', name: 'authors', component: Authors },
  { path: '/signup', name: 'signup', component: SignUp },
  { path: '/bookLists', name: 'bookLists', component: BookLists }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
