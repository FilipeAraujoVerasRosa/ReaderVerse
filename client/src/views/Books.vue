<template>
  <b-container fluid id="books" class="mt-4">
    <b-row>
      <b-col md>
        <create-book></create-book>
      </b-col>
      <b-col sm>
        <b-row class="book-input mb-5 m-auto">
          <b-button v-if="title.length == 0 && page.length == 0" size="lg" class="mb-3" variant="dark" @click="getBooks">Retrieve all books</b-button>
          <b-button v-else size="lg" class="mb-3" variant="dark" @click="getBooksWithQuery(title, page)">Retrieve books</b-button>
          <b-row class="m-auto">
            <b-form-input size="sm" placeholder="Search" v-model="title"></b-form-input>
          </b-row>
          <b-row class="book-input mb-3 mt-2 m-auto">
            <b-form-input size="sm" placeholder="Page" v-model="page"></b-form-input>
          </b-row>
          <p v-if="clickedBooks && books.length <= 0">No book in the system</p>
          <p v-else-if="clickedBooks && books">{{getBooksMessage}}</p>
          <div v-for="book in books" :key="book._id">
            <router-link style="text-decoration: none; color: inherit;" :to="`/book/${book.isbn}`">
              {{ book.name }}
            </router-link>
          </div>
        </b-row>
        <b-row class="book-input m-auto">
          <b-button size="lg" class="mb-3" variant="dark" @click="deleteBooks">Delete books</b-button>
          <p>{{deleteBooksMessage}}</p>
        </b-row>
      </b-col>
      <b-col sm>
        <b-row class="book-input mb-4 m-auto">
          <isbn-input class="mt-3 mb-3" @submitIsbn="getBook" button-message="Retrieve Book"></isbn-input>
          <span v-if="book.name">
            <p>Name: {{ book.name }}</p>
            <p>Synopsis: {{ book.synopsis }}</p>
          </span>
          <p v-else-if="clickedBook && book <= 0">Book not found</p>
        </b-row>
        <b-row class="book-input m-auto">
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
      title: '',
      page: '',
      getBooksMessage: '',
      deleteBooksMessage: '',
      deleteBookMessage: '',
      clickedBooks: false,
      clickedBook: false
    }
  },
  methods: {
    async getBooks() {
      try {
        const response = await Api.get('/books/v1')
        this.books = response.data.Books
        this.clickedBooks = true
        this.getBooksMessage = 'Here are all of the books:'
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
        this.clickedBook = true
        console.log(response.data)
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
        this.clickedBook = true
      } catch (error) {
        this.book = ''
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
