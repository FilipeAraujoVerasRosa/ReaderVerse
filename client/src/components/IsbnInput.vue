<template>
    <div class="isbnInput">
        <label for="">Write the book isbn: </label><br>
        <input id="isbn" type="text" v-model="isbn" @input="emitIsbn"><br>
    </div>
</template>

<script>
export default {
  name: 'IsbnInput',
  data() {
    return {
      isbn: ''
    }
  },
  methods: {
    emitIsbn() {
      this.$emit('update:isbn', this.isbn)
    }
  }
}
</script>
