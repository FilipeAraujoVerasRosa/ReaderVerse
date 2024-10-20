<template>
  <b-container fluid id="bookPage"><br>
    <b-row>
      <b-col>
        <create-book></create-book>
      </b-col>
      <b-col>
        <b-row class="specificBook mb-5 m-auto">
          <b-button v-if="title.length == 0 && page.length == 0" size="lg" class="mb-3" variant="dark" @click="getBooks">Retrieve all books</b-button>
          <b-button v-else size="lg" class="mb-3" variant="dark" @click="getBooksWithQuery(title, page)">Retrieve books</b-button>
          <b-col>
            <b-form-input size="sm" placeholder="Search" v-model="title"></b-form-input>
          </b-col>
          <b-col class="mb-3">
            <b-form-input size="sm" placeholder="Page" v-model="page"></b-form-input>
          </b-col>
          <p v-if="getBooksError">No books in the system</p>
          <p v-if="book">Here are all books:</p>
          <div v-for="book in books" :key="book._id">
            {{ book.name }}
          </div>
        </b-row>
        <b-row class="specificBook m-auto">
          <b-button size="lg" class="mb-3" variant="dark" @click="deleteBooks">Delete books</b-button>
          <p>{{deleteBooksMessage}}</p>
        </b-row>
      </b-col>
      <b-col>
        <b-row class="specificBook mb-4 m-auto">
          <isbn-input class="mt-3 mb-3" @submitIsbn="getBook" button-message="Retrieve Book"></isbn-input>
          <p v-if="book">Book name: {{ book.name }}</p>
          <p v-if="getBookError">Book not found</p>
        </b-row>
        <b-row class="specificBook m-auto">
          <isbn-input class="mt-3 mb-3" @submitIsbn="deleteBook" button-message="Delete Book"></isbn-input>
          <p>{{ deleteBookMessage }}</p>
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
      deleteBooksMessage: '',
      deleteBookMessage: '',
      title: '',
      page: '',
      getBooksError: false,
      getBookError: false,
      deleteError: false
    }
  },
  methods: {
    async getBooks() {
      try {
        const response = await Api.get('/books/v1')
        this.books = response.data.Books
      } catch (error) {
        this.books = []
        this.getBooksError = true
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
        this.deleteBooksMessage = 'All books deleted sucessfully'
      } catch (error) {
        this.deleteBooksMessage = 'Error deleting books'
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
        this.getBookError = true
        console.log(error.message)
      }
    },
    async deleteBook(isbn) {
      try {
        await Api.delete(`/books/v1/${isbn}`)
        this.deleteBookMessage = 'Book deleted successfully'
      } catch (error) {
        this.deleteBookMessage = 'Book not found'
        console.log(error.message)
      }
    }
  }

}
</script>

<style>
@import "../global.css";
</style>
