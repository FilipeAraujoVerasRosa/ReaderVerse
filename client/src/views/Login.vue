<template>
  <div class="login-container">
    <h1>Welcome to Our Book App</h1>
    <p>Login into your account</p>

    <b-form @submit.prevent="submitForm()">
      <b-form-group label="Username" label-for="username">
        <b-form-input
          id="username"
          v-model="username"
          required
          placeholder="Enter your username"
        ></b-form-input><br>
      </b-form-group>

      <b-form-group label="Password" label-for="password">
        <b-form-input
          id="password"
          type="password"
          v-model="password"
          required
          placeholder="Enter your password"
        ></b-form-input><br>
      </b-form-group>
      <b-button type="submit" variant="primary">Log in</b-button><br><br>
      <p>{{ message }}</p>
    </b-form>

    <p>{{ postMessage }}</p>
  </div>
</template>

<script>
import { Api } from '@/Api'

export default {
  data() {
    return {
      message: '',
      username: '',
      password: ''
    }
  },
  methods: {
    async submitForm() {
      try {
        const response = await Api.post('/users/v1/login', {
          username: this.username,
          password: this.password

        })

        const { token } = response.data
        localStorage.setItem('authToken', token)

        this.message = 'Logged in successfully'
      } catch (error) {
        console.error(error)// Shows the error details in the console

        this.message = 'Username or password incorrect'
        console.log(error)
      }
    }
  }
}
</script>

<style>
  .login-container {
    max-width: 400px;
    margin: 0 auto;
    padding: 20px;
  }
</style>
