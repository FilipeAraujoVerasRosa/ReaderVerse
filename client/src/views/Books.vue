<template>
  <b-container fluid id="pages" class="mt-5 mb-0"><br>
    <b-row id="rowsBook">
      <b-col>
        <create-book></create-book>
      </b-col>
      <b-col>
        <b-row class="specificBook mb-5 justify-content-center" style="max-width: 600px; margin: 0 auto;">
          <b-button v-if="title.length == 0 && page.length == 0" size="lg" class="mb-3" variant="dark" @click="getBooks">Retrieve all books</b-button>
          <b-button v-else size="lg" class="mb-3" variant="dark" @click="getBooksWithQuery(title, page)">Retrieve books</b-button>
          <b-col>
            <b-form-input size="sm" placeholder="Search" v-model="title"></b-form-input>
          </b-col>
          <b-col>
            <b-form-input size="sm" placeholder="Page" v-model="page"></b-form-input>
          </b-col>
          <br><br>
          <p id="pBook" v-if="books.length> 0">Here are all books:</p>
          <p id="pBook" v-show="books.length <= 0">No books in the system</p>
          <div v-for="book in books" :key="book._id">
            {{ book.name }}
          </div>
        </b-row>
        <b-row class="specificBook justify-content-center" style="max-width: 600px; margin: 0 auto;">
          <b-button size="lg" class="mb-5" variant="dark" @click="deleteBooks">Delete books</b-button><br><br>
          <p id="pBook">{{message}}</p>
        </b-row>
      </b-col>
      <b-col>
        <b-row class="specificBook mb-4 justify-content-center" style="max-width: 600px; margin: 0 auto;">
          <isbn-input class="mt-3" @submitIsbn="getBook" button-message="Retrieve Book"></isbn-input>
          <p id="pBook" v-if="book.name">Book Name: {{ book.name }}</p>
          <p id="pBook" v-else>No book found</p>
        </b-row>
        <b-row class="specificBook justify-content-center" style="max-width: 600px; margin: 0 auto;">
          <isbn-input class="mt-3" @submitIsbn="deleteBook" button-message="Delete Book"></isbn-input>
          <p id="pBook" v-if="deletedMessage.length > 1">{{ deletedMessage }}</p>
          <p id="pBook" v-else>Error deleting book</p>
        </b-row>
      </b-col>
    </b-row>
  </b-container>
</template>

<script>
// @ is an alias to /src
import { Api } from '@/Api'
import IsbnInput from '../components/IsbnInput.vue'
import CreateBook from '@/components/CreateBook.vue'

export default {
  components: { CreateBook, IsbnInput },
  name: 'Book',
  data() {
    return {
      books: [],
      book: '',
      message: '',
      deletedMessage: '',
      title: '',
      page: '',
      error: ''
    }
  },
  methods: {
    async getBooks() {
      try {
        const response = await Api.get('/books/v1')
        this.books = response.data.Books
      } catch (error) {
        this.books = []
        console.log(error.message)
      }
    },
    async getBooksWithQuery(title, page) {
      try {
        let response = ''
        if (page.length === 0) {
          response = await Api.get(`/books/v1?name=${title}`)
        } if (title.length === 0) {
          response = await Api.get(`/books/v1?page=${page}`)
        } else {
          response = await Api.get(`/books/v1?name=${title}&page=${page}`)
        }
        this.books = response.data.Books
        console.log()
      } catch (error) {
        this.books = []
        console.log(error)
      }
    },
    async deleteBooks() {
      try {
        await Api.delete('/books/v1')
        this.message = 'All books deleted sucessfully'
      } catch (error) {
        this.message = 'Error deleting books'
        console.log(error.message)
      }
    },
    async getBook(isbn) {
      try {
        console.log(`${isbn}`)
        const response = await Api.get(`/books/v1/${isbn}`)
        this.book = response.data
      } catch (error) {
        this.book = ''
        console.log(error.message)
      }
    },
    async deleteBook(isbn) {
      try {
        await Api.delete(`/books/v1/${isbn}`)
        this.deletedMessage = 'Book deleted successfully'
      } catch (error) {
        this.error = true
        console.log(error.message)
      }
    }
  }

}
</script>

<style>
@import "../global.css";
</style>
