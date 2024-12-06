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

      <b-form-group class="mb-3" label="Sign up as Admin" label-for="is-admin">
        <b-form-checkbox id="is-admin" v-model="isAdmin">
          Register as Admin
        </b-form-checkbox>
      </b-form-group>

      <b-form-group v-if="isAdmin" class="mb-4" label="Admin Secret" label-for="admin-secret">
        <b-form-input
          id="admin-secret"
          v-model="adminSecret"
          type="password"
          required
          placeholder="Enter the admin secret"
        ></b-form-input>
      </b-form-group>

      <b-row>
        <b-col class="d-flex justify-content-center mb-2">
          <b-button v-b-modal.signup-modal size="lg" type="submit" variant="dark">Sign up</b-button>
        </b-col>
      </b-row>
      <b-row>
        <b-col class="d-flex justify-content-center">
          <p v-if="message">{{ message }}</p>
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
      name: '',
      isAdmin: false,
      adminSecret: ''
    }
  },
  methods: {
    async submitForm() {
      try {
        const payload = {
          username: this.username,
          password: this.password,
          email: this.email,
          name: this.name,
          isAdmin: this.isAdmin,
          adminSecret: this.isAdmin ? this.adminSecret : null
        }

        const response = await Api.post('/users/v1', payload)
        this.users.push(response.data)
        this.message = 'User registered successfully!'
      } catch (error) {
        console.log(error)
        this.message = error.message
      }
    }
  }
}

</script>

<style>
@import '../global.css';
</style>
