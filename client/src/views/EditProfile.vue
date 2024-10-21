<template>
    <b-container fluid class="mt-3 default-container" id="edit-Profile">
      <h1 style="text-align: center;">Edit Profile</h1>
      <b-form @submit.prevent="submitChanges">
        <b-form-group class="m-1" label="Name" label-for="name" label-align-sm="left">
          <b-form-input
            id="name"
            v-model="user.name"
            required
            placeholder="Enter your name"
          ></b-form-input>
        </b-form-group>

        <b-form-group class="m-1" label="Username" label-for="username" label-align-sm="left">
          <b-form-input
            id="username"
            v-model="user.username"
            required
            placeholder="Enter your username"
          ></b-form-input>
        </b-form-group>

        <b-form-group class="m-1" label="Password" label-for="password" label-align-sm="left">
          <b-form-input
            id="password"
            v-model="user.password"
            @input="passwordChanged = true"
            placeholder="Enter your new password"
          ></b-form-input>
        </b-form-group>

        <b-form-group class="m-1" label="Bio" label-for="bio" label-align-sm="left">
          <b-form-textarea
            id="bio"
            v-model="user.bio"
            placeholder="Enter your bio"
          ></b-form-textarea>
        </b-form-group>

        <div class="d-flex justify-content-center mt-3">
          <b-button size="lg" type="submit" variant="dark">Save Changes</b-button>
        </div>
      </b-form>
      <p>{{ postMessage }}</p>
    </b-container>
  </template>

<script>
import { Api } from '@/Api'

export default {
  data() {
    return {
      user: {
        name: '',
        password: '',
        username: '',
        bio: ''
      },
      passwordChanged: false,
      postMessage: ''
    }
  },
  async mounted() {
    await this.fetchUserDetails()
  },
  methods: {
    async fetchUserDetails() {
      try {
        const response = await Api.get(`/users/v1/${this.$route.params.username}`)
        this.user = response.data.user
      } catch (error) {
        console.error('Error fetching user details:', error)
      }
    },
    async submitChanges() {
      try {
        const response = await Api.patch(`/users/v1/${this.$route.params.username}`, this.user)
        console.log('Profile updated', response.data)
        if (this.$route.params.username !== this.user.username || this.passwordChanged) {
          localStorage.removeItem('authToken')
          localStorage.removeItem('currentUser')
          this.$router.push('/login')
        } else {
          this.postMessage = 'Profile updated successfully!'
          this.$router.push('/profile')
        }
      } catch (error) {
        this.postMessage = 'Error updating profile'
        console.error('Error updating profile:', error)
      }
    }
  }
}
</script>

  <style>
  @import '../global.css';
  </style>
