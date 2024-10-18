<template>
  <div id="app">
    <div id="nav">
      <div class="row">
        <div class="col">
          <router-link to="/">Home</router-link>
        </div>
        <div class="col">
          <router-link to="/users">User</router-link>
        </div>
        <div class="col">
          <router-link to="/signup">Sign Up</router-link> <!-- New sign-up link -->
        </div>
        <div class="col">
          <router-link to="/profile">Profile</router-link>
        </div>
        <div class="col">
          <router-link to="/books">Books</router-link>
        </div>
        <div class="col">
          <router-link to="/authors">Authors</router-link>
        </div>
        <div class="col">
          <router-link to="/bookLists">BookLists</router-link>
        </div>
      </div>
    </div>
    <!-- Render the content of the current page view -->
    <router-view/>
  </div>
</template>

<style>
#app {
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}
#nav {
  background-color: whitesmoke;
  width: 100%;
  height: 100px;
}
</style>
