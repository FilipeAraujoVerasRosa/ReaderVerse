<template>
  <b-form>
    <b-button size="lg" variant="dark" @click="emitId">
      {{ buttonMessage }}</b-button><br><br>
    <b-form-group label="Author id:" label-for="id"></b-form-group>
    <b-form-input
      id="id"
      v-model="id"
      type="text"
      required>
    </b-form-input><br>
  </b-form>
</template>

<script>
export default {
  name: 'AuthorId',
  props: ['buttonMessage'],
  data() {
    return {
      id: ''
    }
  },
  methods: {
    emitId() {
      console.log(this.id)
      this.$emit('submitId', this.id)
    }
  }
}
</script>
