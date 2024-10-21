<template>
  <b-form>
    <b-button size="lg" variant="dark" @click="emitName">
      {{ buttonMessage }}</b-button>
    <b-form-group class="mt-2" label="Author name:" label-for="name"></b-form-group>
    <b-form-input
      id="name"
      v-model="name"
      type="text"
      required>
    </b-form-input>
  </b-form>
</template>

<script>
export default {
  name: 'AuthorName',
  props: ['buttonMessage'],
  data() {
    return {
      name: ''
    }
  },
  methods: {
    emitName() {
      console.log(this.name)
      this.$emit('submitName', this.name)
    }
  }
}
</script>
