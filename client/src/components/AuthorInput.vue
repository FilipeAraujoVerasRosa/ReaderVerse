<template>
    <div class="authorId">
        <label for="">Write the author id: </label><br>
        <input id="id" type="text" v-model="id" @input="emitId"><br>
    </div>
</template>

<script>
export default {
  name: 'AuthorId',
  data() {
    return {
      id: ''
    }
  },
  methods: {
    emitId() {
      this.$emit('update:id', this.id)
    }
  }
}
</script>
