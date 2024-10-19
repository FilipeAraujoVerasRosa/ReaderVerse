<template>
  <div class="mt-5 d-flex justify-content-center align-items-center">
    <div id="signup-container">
        <h1 style="text-align: center;">Sign up here</h1>
        <b-form @submit.prevent="submitForm">
          <b-form-group class="m-1" label="Username" label-for="username" label-align-sm="left">
            <b-form-input
              id="username"
              v-model="username"
              required
              placeholder="Enter your username"
            ></b-form-input>
          </b-form-group>

          <b-form-group class="m-2" label="Password" label-for="password">
            <b-form-input
              id="password"
              type="password"
              v-model="password"
              required
              placeholder="Enter your password"
            ></b-form-input>
          </b-form-group>

          <b-form-group class="m-2" label="Email" label-for="email">
            <b-form-input
              id="email"
              type="email"
              v-model="email"
              required
              placeholder="Enter your email"
            ></b-form-input>
          </b-form-group>

          <b-form-group class="m-2" label="Name" label-for="name">
            <b-form-input
              id="name"
              v-model="name"
              required
              placeholder="Enter your name"
            ></b-form-input>
          </b-form-group><br>

          <div class="d-flex justify-content-center">
            <b-button type="submit" variant="primary">Sign up</b-button>
          </div>
        </b-form>

        <p>{{ postMessage }}</p>
    </div>
  </div>
  </template>

<script>
import { Api } from '@/Api'

export default {
  data() {
    return {
      users: [],
      postMessage: '',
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
        this.postMessage = 'User created successfully!'
      } catch (error) {
        this.postMessage = 'Error creating user'
      }
    }
  }
}
</script>

<style>
@import '../global.css';
</style>
