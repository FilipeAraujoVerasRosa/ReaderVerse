<template>
    <div>
        <form>

            <b-button variant="primary" @click="patchBook()">Partial Update</b-button><br><br>

            <label>Book name:</label><br>
            <input type="text" required v-model="bookData.name"><br>

            <label>Author:</label><br>
            <input type="text" required v-model="bookData.author"><br>

            <label>Isbn:</label><br>
            <input type="text" required v-model="bookData.isbn"><br>

            <label>Genre:</label><br>
            <input type="text" required v-model="bookData.genre"><br>

            <label>Publication date:</label><br>
            <input type="text" required v-model="bookData.publication_date"
            placeholder="yyyy-mm-dd"><br>

            <label>Synopsis:</label><br>
            <input type="text" required v-model="bookData.synopsis"><br>
        </form><br>
        <p>{{ message }}</p>
    </div>
</template>

<script>
import { Api } from '@/Api'

export default {
  name: 'PartialUpdate',
  data() {
    return {
      bookData: {
        name: '',
        author: '',
        isbn: '',
        genre: '',
        publication_date: '',
        synopsis: ''
      },
      message: ''
    }
  },
  methods: {
    async patchBook() {
      try {
        console.log(this.bookData)
        console.log(this.bookData.isbn)
        await Api.patch(`/books/v1/${this.bookData.isbn}`, {
          name: this.bookData.name,
          author: this.bookData.author,
          isbn: this.bookData.isbn,
          genre: this.bookData.genre,
          publication_date: this.bookData.publication_date,
          synopsis: this.bookData.synopsis
        })
        this.message = 'Book updated successfully!'
      } catch (error) {
        this.message = 'Error updating book'
        console.log(error.message)
      }
    }
  }
}
</script>
