import { createRouter, createWebHistory } from 'vue-router'

import Home from './views/Home.vue'
import Books from './views/Books.vue'
import Authors from './views/Authors.vue'
import SignUp from './views/SignUp.vue'
import BookList from './views/BookList.vue'
import TBRList from './views/TBRList.vue'
import CurrentReadList from './views/CurrentReadList.vue'
import Users from './views/Users.vue'
import Profile from './views/Profile.vue'
import Login from './views/Login.vue'
import BookPage from './views/BookPage.vue'
import AuthorPage from './views/AuthorPage.vue'
import Search from './views/Search.vue'
import ServerError from './views/ServerError.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/books', name: 'books', component: Books },
  { path: '/authors', name: 'authors', component: Authors },
  { path: '/signup', name: 'signup', component: SignUp },
  { path: '/users', name: 'users', component: Users },
  { path: '/search', name: 'search', component: Search },
  { path: '/server-error', name: 'ServerError', component: ServerError },
  {
    path: '/profile',
    name: 'profile',
    component: Profile,
    meta: { requiresAuth: true }
  },
  {
    path: '/edit-profile/:username',
    name: 'EditProfile',
    component: () => import('@/views/EditProfile.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/:username/booklist/:bookListid',
    name: 'Booklist',
    component: BookList,
    meta: { requiresAuth: true }
  },
  {
    path: '/:username/tbrList',
    name: 'TBRList',
    component: TBRList,
    meta: { requiresAuth: true }
  },
  {
    path: '/:username/currentReadList',
    name: 'CurrentReadList',
    component: CurrentReadList,
    meta: { requiresAuth: true }
  },
  {
    path: '/book/:bookIsbn',
    name: 'BookPage',
    component: BookPage
  },
  {
    path: '/author/:authorId',
    name: 'AuthorPage',
    component: AuthorPage
  },
  { path: '/login', name: 'login', component: Login }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth) {
    const token = localStorage.getItem('authToken')
    if (token) {
      next()
    } else {
      next('/login')
    }
  } else {
    next()
  }
})

export default router
