<template>
  <b-form>
    <b-button size="lg" variant="dark" @click="emitUsername">
      {{ buttonMessage }}</b-button><br><br>
    <b-form-group label="Write your username:" label-for="username"></b-form-group>
    <b-form-input
      id="username"
      v-model="username"
      type="text"
      required>
    </b-form-input>
  </b-form>
</template>

<script>
export default {
  name: 'UsernameInput',
  props: ['buttonMessage'],
  data() {
    return {
      username: ''
    }
  },
  methods: {
    emitUsername() {
      console.log(this.username)
      this.$emit('submitUsername', this.username)
    }
  }
}
</script>
