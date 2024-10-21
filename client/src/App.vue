<template>
  <div class="app">
    <b-row class="firstRow">
      <b-navbar class="fixed-top">
        <b-navbar-brand><router-link class="router" to="/">ReaderVerse</router-link></b-navbar-brand>
          <b-nav pills><br>
            <b-nav-item class="m-1"><router-link class="router" to="/users">User</router-link></b-nav-item>
            <b-nav-item class="m-1"><router-link class="router" to="/signup">Sign Up</router-link></b-nav-item>
            <b-nav-item class="m-1"><router-link class="router" to="/login">Login</router-link></b-nav-item>
            <b-nav-item class="m-1"><router-link class="router" to="/books">Books</router-link></b-nav-item>
            <b-nav-item class="m-1"><router-link class="router" to="/authors">Authors</router-link></b-nav-item>
            <b-nav-item class="m-1"><router-link class="router" to="/bookLists">BookLists</router-link></b-nav-item>
            <b-nav-item class="m-1"><router-link class="router" to="/profile">Profile</router-link></b-nav-item>

          </b-nav>
        </b-navbar>
    </b-row>
    <b-row class="secondRow">
      <router-view/>
    </b-row>
  </div>
</template>

<style>
@import "./global.css";
</style>
