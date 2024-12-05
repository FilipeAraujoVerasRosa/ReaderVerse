<template>
  <div class="app container-fluid">
    <b-row class="navBar">
      <b-navbar class="fixed-top">
        <b-navbar-brand><router-link class="routers" to="/">ReaderVerse</router-link></b-navbar-brand>
          <b-nav pills>
            <b-nav-item class="m-1"><router-link class="routers" to="/search">Search</router-link></b-nav-item>
            <b-nav-item class="m-1"><router-link class="routers" to="/signup">Sign Up</router-link></b-nav-item>
            <b-nav-item v-if="!isloggedIn" class="m-1"><router-link class="routers" to="/login">Login</router-link></b-nav-item>
            <b-nav-item v-if="isAdmin" class="m-1"><router-link class="routers" to="/books">Books</router-link></b-nav-item>
            <b-nav-item v-if="isAdmin" class="m-1"><router-link class="routers" to="/authors">Authors</router-link>
            </b-nav-item>
            <b-nav-item class="m-1"><router-link class="routers" to="/profile">Profile</router-link></b-nav-item>
          </b-nav>
        </b-navbar>
    </b-row>
    <b-row class="page-content">
      <router-view @login="handleLogin" />
    </b-row>
  </div>
</template>

<script>
export default {
  data() {
    return {
      isAdmin: localStorage.getItem('isAdmin') === 'true',
      isloggedIn: !!localStorage.getItem('authToken')
    }
  },
  methods: {
    handleLogin() {
      this.isAdmin = localStorage.getItem('isAdmin') === 'true'
      this.isloggedIn = !!localStorage.getItem('authToken')
    }
  }
}
</script>

<style>
@import "./global.css";
</style>
