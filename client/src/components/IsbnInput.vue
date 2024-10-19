<template>
  <b-form>
    <b-button size="lg" variant="dark" @click="emitIsbn">
      {{ buttonMessage }}</b-button><br><br>
    <b-form-group label="Book isbn:" label-for="isbn"></b-form-group>
    <b-form-input
      id="isbn"
      v-model="isbn"
      type="text"
      required>
    </b-form-input><br>
  </b-form>
</template>

<script>

export default {
  name: 'IsbnInput',
  props: ['buttonMessage'],
  data() {
    return {
      isbn: ''
    }
  },
  methods: {
    emitIsbn() {
      console.log(this.isbn)
      this.$emit('submitIsbn', this.isbn)
    }
  }
}
</script>
