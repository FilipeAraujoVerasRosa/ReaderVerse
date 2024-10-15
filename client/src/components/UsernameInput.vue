<template>
    <div class="UsernameInput">
        <label for="">Write your username: </label><br>
        <input id="username" type="text" v-model="username" @input="emitUsername"><br>
    </div>
</template>

<script>
export default {
  name: 'UsernameInput',
  data() {
    return {
      username: ''
    }
  },
  methods: {
    emitUsername() {
      this.$emit('update:username', this.username)
    }
  }
}
</script>
