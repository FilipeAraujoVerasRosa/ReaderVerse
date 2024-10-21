<template>
  <b-form>
    <div class="d-flex justify-content-center">
      <b-button id="specificButton" size="lg" variant="dark" @click="emitIsbn">
        {{ buttonMessage }}</b-button>
    </div>
    <b-form-group class="mt-2" label="Book isbn:" label-for="isbn"></b-form-group>
    <b-form-input
      id="isbn"
      v-model="isbn"
      type="text"
      required>
    </b-form-input>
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
