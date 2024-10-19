<template>
    <b-container fluid id="pages" class="mt-5 mb-0">
      <h1 class="fw-bold">Welcome traveler!</h1>
      <p>Hopefully it works</p>
      <b-row>
        <b-col>
          <b-button variant="dark" @click="getUsers()">Retrieve Users</b-button><br><br>
          <p v-if="users.length > 0">Here are all users: </p>
          <p v-show="users.length <= 0">No users in the system</p>
          <div v-for="user in users" :key="user.username">
            {{ user.username }}
          </div>
        </b-col>
        <b-col>
          <b-button variant="dark" @click="deleteUsers()">Delete users</b-button><br><br>
          <p>{{message}}</p>
        </b-col>
        <b-col>
          <b-button variant="dark" @click="getUser(username)">Retrieve user</b-button><br><br>
          <username-input @update:username="username = $event"></username-input><br><br>
          <p v-if="user.username">The user's username: {{ user.username }}</p>
          <p v-else>No user found</p>
        </b-col>
        <b-col>
          <b-button variant="dark" @click="deleteUser(username)">Delete user</b-button><br><br>
          <username-input @update:username="username = $event"></username-input><br><br>
          <p v-if="deletedMessage.length > 1">{{ deletedMessage }}</p>
          <p v-else>Error deleting user</p>
        </b-col>
      </b-row>
    </b-container>
</template>

<script>
// @ is an alias to /src
import { Api } from '@/Api'
import UsernameInput from '@/components/UsernameInput.vue'

export default {
  components: { UsernameInput },
  name: 'User',
  data() {
    return {
      users: [],
      user: '',
      message: '',
      deletedMessage: ''
    }
  },
  methods: {
    async getUsers() {
      try {
        const response = await Api.get('/users/v1')
        this.users = response.data.Users
      } catch (error) {
        this.users = []
        console.log(error)
      }
    },
    async deleteUsers() {
      try {
        await Api.delete('/users/v1')
        this.message = 'All users deleted sucessfully'
      } catch (error) {
        this.message = 'Error deleting users'
        console.log(error)
      }
    },
    async getUser(username) {
      try {
        const response = await Api.get(`/users/v1/${username}`)
        this.user = response.data
      } catch (error) {
        this.user = ''
        console.log(error)
      }
    },
    async deleteUser(username) {
      try {
        await Api.delete(`/users/v1/${username}`)
        this.deletedMessage = 'User deleted successfully'
      } catch (error) {
        console.log(error)
      }
    }
  }

}
</script>

<style>
@import "../global.css";
</style>
