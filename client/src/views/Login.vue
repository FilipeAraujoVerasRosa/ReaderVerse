<template>
  <b-container class="default-container" id="login-container">
    <h1>Login here</h1>
    <b-form @submit.prevent="submitForm(username)">
      <b-form-group class="mb-3" label="Username" label-for="username" label-align>
        <b-form-input
          id="username"
          v-model="username"
          required
          placeholder="Enter your username"
        ></b-form-input>
      </b-form-group>
      <b-form-group class="mb-2" label="Password" label-for="password">
        <b-form-input
          id="password"
          type="password"
          v-model="password"
          required
          placeholder="Enter your password"
        ></b-form-input><br>
      </b-form-group>

      <b-row>
        <b-col class="d-flex justify-content-center mb-3">
          <b-button v-b-modal.login-modal size="lg" type="submit" variant="dark">Log in</b-button>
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
      message: '',
      username: '',
      password: '',
      visibleModal: false
    }
  },
  methods: {
    async submitForm() {
      try {
        const response = await Api.post('/users/v1/login', {
          username: this.username,
          password: this.password

        })

        const { token, user } = response.data
        console.log(response.data)
        localStorage.setItem('authToken', token)
        localStorage.setItem('currentUser', user.username)
        localStorage.setItem('isAdmin', user.isAdmin)

        this.$emit('login')

        this.$router.push('/profile')
      } catch (error) {
        console.error(error)
        this.visibleModal = true
        this.message = 'Username or password incorrect'
        console.log(error.message)
      }
    }
  }
}
</script>

<style>
@import '../global.css';
</style>
