<template>
    <b-container fluid class="mt-5">
      <h1>Welcome traveler!</h1>
      <b-row>
        <b-col>
          <b-row  class="specificUser mb-5" style="max-width: 600px; margin: 0 auto;">
            <b-button variant="dark" @click="getUsers()">Retrieve Users</b-button>
            <p class="mt-3" v-if="users.length > 0">Here are all users: </p>
            <p v-show="users.length <= 0">No users in the system</p>
            <div v-for="user in users" :key="user.username">
              {{ user.username }}
            </div>
          </b-row>
          <b-row class="specificUser mb-5" style="max-width: 600px; margin: 0 auto;">
            <b-button variant="dark" @click="deleteUsers()">Delete users</b-button>
            <p class="mt-3">{{message}}</p>
          </b-row>
        </b-col>
        <b-col class="specificUser">
          <username-input class="mb-4" @submitUsername="getUser" button-message="Retrieve User"></username-input>
          <p v-if="user.username">The user's username: {{ user.username }}</p>
          <p v-else>No user found</p>
        </b-col>
        <b-col class="specificUser">
          <username-input class="mb-4" @submitUsername="deleteUser" button-message="Delete User"></username-input>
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
        console.log(username)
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
