<template>
    <div>
        <form>

            <b-button @click="createBook">Create Book</b-button><br><br>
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
  name: 'BookForm',
  data() {
    return {
      isEdit: false,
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
    async createBook() {
      try {
        console.log(this.bookData)
        const response = await Api.post('/books/v1', {
          name: this.bookData.name,
          author: this.bookData.author,
          isbn: this.bookData.isbn,
          genre: this.bookData.genre,
          publication_date: this.bookData.publication_date,
          synopsis: this.bookData.synopsis
        })
        this.books.push(response.data)
        this.message = 'Book created successfully!'
      } catch (error) {
        this.message = 'Error creating book'
      }
    }
  }
}
</script>
