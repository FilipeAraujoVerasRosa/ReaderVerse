<template>
  <form class="mt-0 default-container createBooks">
    <b-form-group label="Book Name:" label-for="name"></b-form-group>
    <b-form-input class="mb-1"
      id="name"
      v-model="bookData.name"
      type="text"
      required>
    </b-form-input>

    <b-form-group label="Author ID:" label-for="author"></b-form-group>
    <b-form-input class="mb-1"
      id="author"
      v-model="bookData.authors"
      required>
    </b-form-input>

    <b-form-group label="Book ISBN:" label-for="isbn"></b-form-group>
    <b-form-input class="mb-1"
      id="isbn"
      v-model="bookData.isbn"
      type="text"
      required>
    </b-form-input>

    <b-form-group label="Book Cover Image:" label-for="image"></b-form-group>
    <b-form-input class="mb-1"
      id="image"
      v-model="bookData.image"
      type="text"
      required>
    </b-form-input>

    <b-form-group label="Genre:" label-for="genre"></b-form-group>
    <b-form-input class="mb-1"
      id="genre"
      v-model="bookData.genre"
      type="text"
      required>
    </b-form-input>

    <b-form-group label="Publication Date:" label-for="date"></b-form-group>
    <b-form-input class="mb-1"
      id="date"
      v-model="bookData.publication_date"
      type="text"
      required
      placeholder="yyyy-mm-dd">
    </b-form-input>

    <b-form-group label="Synopsis:" label-for="synopsis"></b-form-group>
    <b-form-input class="mb-1"
      id="synopsis"
      v-model="bookData.synopsis"
      type="text">
    </b-form-input>

    <b-row class="mt-4">
      <b-col class="d-flex justify-content-center">
        <b-button size="lg" variant="dark" @click="createBook">Create Book</b-button>
      </b-col>
      <b-col class="d-flex justify-content-center">
        <b-button size="lg" variant="dark" @click="updateBook">Update Book</b-button>
      </b-col>
    </b-row>
    <p class="fw-bold mt-3 mb-0 d-flex justify-content-center">{{ message }}</p>
  </form>
</template>

<script>
import { Api } from '@/Api'

export default {
  name: 'CreateBook',
  props: ['buttonMessage'],
  data() {
    return {
      books: [],
      bookData: {
        name: '',
        authors: [],
        isbn: '',
        image: '',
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
          authors: this.bookData.authors,
          isbn: this.bookData.isbn,
          image: this.bookData.image,
          genre: this.bookData.genre,
          publication_date: this.bookData.publication_date,
          synopsis: this.bookData.synopsis
        })
        this.books.push(response.data)
        console.log(response.data)
        this.message = 'Book created successfully!'
      } catch (error) {
        console.log(error.message)
        this.message = error.message
      }
    },
    async updateBook() {
      try {
        console.log(this.bookData)
        console.log(this.bookData.isbn)
        await Api.put(`/books/v1/${this.bookData.isbn}`, {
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
        console.log(error)
        console.log(error.message)
      }
    }
  }
}
</script>
