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
                  <b-button class="btn_message" v-on:click="postBook()">Post book</b-button><br>
                  Name: <br><input v-model="name"><br>
                  Author: <br><input v-model="author"><br>
                  Isbn: <br><input v-model="isbn"><br>
                  Genre: <br><input v-model="genre"><br>
                  Publication: <br><input v-model="publication_date" placeholder="yyyy-mm-dd"><br>
                  Synopsis: <br><input v-model="synopsis"><br>
                  <p class="col-xl-12">{{ postMessage }}</p>
              </div>
              <div class="col">
                  <b-button class="btn_message" v-on:click="deleteBooks()">Delete books</b-button>
                  <p class="col-xl-12">{{deleteMessage}}</p>
              </div>
              <div class="col">
                  <b-button class="btn_message" v-on:click="getBook(isbn)">Get book</b-button><br>
                  Isbn: <br><input v-model="isbn"><br><br>
                  <p>{{ book.name }}</p>
              </div>
              <div class="col">
                  <b-button class="btn_message" v-on:click="deleteBook(isbn)">Delete book</b-button><br>
                  Isbn: <br><input v-model="isbn"><br><br>
                  <p>{{ deleteMessage }}</p>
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
      book: '',
      deleteMessage: '',
      postMessage: '',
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
        this.postMessage = 'Book posted!'
      } catch (error) {
        console.log('Error posting book', error)
      }
    },
    // TODO: fix this function
    async deleteBooks() {
      try {
        const response = await Api.delete('/books/v1')
        this.books = response
        this.deleteMessage = 'Books deleted sucessfully!'
      } catch (error) {
        console.log('Error deleting books', error)
      }
    },
    async getBook(isbn) {
      try {
        const response = await Api.get(`/books/v1/${isbn}`)
        this.book = response.data
        console.log(this.book)
      } catch (error) {
        console.log('Error retrieving book', error)
      }
    },
    async deleteBook(isbn) {
      try {
        const response = await Api.delete(`/books/v1/${isbn}`)
        this.book = response.data
        this.deleteMessage = 'Book deleted successfully'
      } catch (error) {
        console.log('Error deleting book', error)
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
