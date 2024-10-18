<template>
    <div class="signup-container">
      <h1>Welcome to Our Book App</h1>
      <p>Create an account to get started</p>

      <b-form @submit.prevent="submitForm">
        <b-form-group label="Username" label-for="username">
          <b-form-input
            id="username"
            v-model="username"
            required
            placeholder="Enter your username"
          ></b-form-input>
        </b-form-group>

        <b-form-group label="Password" label-for="password">
          <b-form-input
            id="password"
            type="password"
            v-model="password"
            required
            placeholder="Enter your password"
          ></b-form-input>
        </b-form-group>

        <b-form-group label="Email" label-for="email">
          <b-form-input
            id="email"
            type="email"
            v-model="email"
            required
            placeholder="Enter your email"
          ></b-form-input>
        </b-form-group>

        <b-form-group label="Name" label-for="name">
          <b-form-input
            id="name"
            v-model="name"
            required
            placeholder="Enter your name"
          ></b-form-input>
        </b-form-group><br>

        <b-button type="submit" variant="primary">Sign Up</b-button><br>
      </b-form>

      <p>{{ postMessage }}</p>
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
  .signup-container {
    max-width: 400px;
    margin: 0 auto;
    padding: 20px;
  }
  </style>
