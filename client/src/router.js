import { createRouter, createWebHistory } from 'vue-router'

import Home from './views/Home.vue'
import Books from './views/Books.vue'
import Authors from './views/Authors.vue'
import SignUp from './views/SignUp.vue'
import BookLists from './views/BookLists.vue'
import Users from './views/Users.vue'
import Profile from './views/Profile.vue'
import Login from './views/Login.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/books', name: 'books', component: Books },
  { path: '/authors', name: 'authors', component: Authors },
  { path: '/signup', name: 'signup', component: SignUp },
  { path: '/bookLists', name: 'bookLists', component: BookLists },
  { path: '/users', name: 'users', component: Users },
  {
    path: '/profile',
    name: 'profile',
    component: Profile,
    beforeEnter: (to, from, next) => {
      const token = localStorage.getItem('authToken')
      if (token) {
        next()
      } else {
        next('/login')
      }
    }
  },
  { path: '/login', name: 'login', component: Login }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
