<template>
  <b-container fluid class="default-container mt-3" id="signup-container">
    <h1>Sign up here</h1>
    <b-form @submit.prevent="submitForm">
      <b-form-group class="mb-1" label="Username" label-for="username" label-align-sm="left">
        <b-form-input
          id="username"
          v-model="username"
          required
          placeholder="Enter your username"
        ></b-form-input>
      </b-form-group>

      <b-form-group class="mb-1" label="Password" label-for="password">
        <b-form-input
          id="password"
          type="password"
          v-model="password"
          required
          placeholder="Enter your password"
        ></b-form-input>
      </b-form-group>

      <b-form-group class="mb-1" label="Email" label-for="email">
        <b-form-input
          id="email"
          type="email"
          v-model="email"
          required
          placeholder="Enter your email"
        ></b-form-input>
      </b-form-group>

      <b-form-group class="mb-4" label="Name" label-for="name">
        <b-form-input
          id="name"
          v-model="name"
          required
          placeholder="Enter your name"
        ></b-form-input>
      </b-form-group>

      <b-row>
        <b-col class="d-flex justify-content-center">
          <b-button v-b-modal.signup-modal size="lg" type="submit" variant="dark">Sign up</b-button>
          <b-modal id="signup-modal">
            <p v-if="message">{{ message }}</p>
          </b-modal>
        </b-col>
      </b-row>
    </b-form>
  </b-container>
</template>

<script>
import { Api } from '@/Api'

export default {
  data() {
    return {
      users: [],
      message: '',
      username: '',
      password: '',
      email: '',
      name: ''
    }
  },
  methods: {
    async submitForm() {
      try {
        const response = await Api.post('/users/v1/register', {
          username: this.username,
          password: this.password,
          email: this.email,
          name: this.name,
          followers: 0,
          bio: ''
        })
        this.users.push(response.data)
        this.message = 'User registered successfully!'
      } catch (error) {
        console.log(error)
        this.message = 'Error creating user'
      }
    }
  }
}
</script>

<style>
@import '../global.css';
</style>
