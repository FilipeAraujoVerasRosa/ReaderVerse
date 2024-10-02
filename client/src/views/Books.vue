<template>
    <div>
      <b-container fluid>
        <h1 class="display-5 fw-bold">Our book app</h1>
        <p class="fs-4">Welcome to our beautiful app</p>
        <div class="buttons">
          <div class="row">
              <div class="col">
                  <b-button class="btn_message" v-on:click="getBooks()">Get books</b-button>
                  <p class="col-xl-12">Books on the server:</p>
                  <div v-for="book in books" :key="book.isbn"><br>
                      <p>{{ book.name }}</p>
                  </div>
              </div>
              <div class="col">
                  <!--TODO: fix the formatting and sending the information-->
                  <b-button class="btn_message" v-on:click="postBook()">Post book</b-button><br>
                  Name: <input v-model="name"><br>
                  Author: <input v-model="author"><br>
                  Isbn: <input v-model="isbn"><br>
                  Genre: <input v-model="genre"><br>
                  Publication: <input v-model="publication_date"><br>
                  Synopsis: <input v-model="synopsis"><br>
                  <p>{{ message }}</p>
              </div>
              <div class="col">
                  <b-button class="btn_message" v-on:click="deleteBooks()">Delete books</b-button>
                  <p class="col-xl-12">{{message}}</p>
              </div>
          </div>
      </div>
      </b-container>
    </div>
</template>

<script>
// @ is an alias to /src
import { Api } from '@/Api'

export default {
  name: 'books',
  data() {
    return {
      books: [],
      message: '',
      name: '',
      author: '',
      isbn: '',
      genre: '',
      publication_date: '',
      synopsis: ''

    }
  },
  methods: {
    async getBooks() {
      try {
        console.log('Starting post book')
        const response = await Api.get('/books/v1')
        console.log(response)
        this.books = response.data.Books
      } catch (error) {
        this.books = []
        console.log('Failed to fetch books', error)
      }
    },
    async postBook() {
      try {
        const response = await Api.post('/books/v1', {
          name: this.name,
          auhtor: this.author,
          isbn: this.isbn,
          genre: this.genre,
          publication_date: this.publication_date,
          synopsis: this.synopsis
        })

        this.books.push(response.data)
        this.message = 'Book posted!'
      } catch (error) {
        console.log('Error posting book', error)
      }
    },
    // TODO: fix this function
    async deleteBooks() {
      try {
        const response = await Api.delete('/books/v1')
        this.books = response
        this.message = 'Books deleted sucessfully!'
      } catch (error) {
        console.log('Error deleting books', error)
      }
    }
  }
}
</script>

<style>
.btn_message {
    margin-bottom: 1em;
}
</style>
