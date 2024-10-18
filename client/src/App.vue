<template>
  <div class="app">
      <b-navbar class="bg-info">
        <b-navbar-brand variant="dark">Nav Bar</b-navbar-brand>
        <div class="d-flex justify-content-center w-100">
          <b-nav pills><br>
            <b-nav-item class="m-1"><router-link to="/">Home</router-link></b-nav-item>
            <b-nav-item class="m-1"><router-link to="/users">User</router-link></b-nav-item>
            <b-nav-item class="m-1"><router-link to="/signup">Sign Up</router-link></b-nav-item>
            <b-nav-item class="m-1"><router-link to="/login">Login</router-link></b-nav-item>
            <b-nav-item class="m-1"><router-link to="/books">Books</router-link></b-nav-item>
            <b-nav-item class="m-1"><router-link to="/authors">Authors</router-link></b-nav-item>
            <b-nav-item class="m-1"><router-link to="/bookLists">BookLists</router-link></b-nav-item>
          </b-nav>
        </div>
      </b-navbar>
    <router-view/>
  </div>
</template>

<style>
@import "./global.css";
</style>
