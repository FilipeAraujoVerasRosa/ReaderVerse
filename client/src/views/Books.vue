<template>
    <b-container fluid><br>
      <b-row>
        <b-col>
          <create-book></create-book>
        </b-col>
        <b-col>
          <b-button variant="dark" @click="getBooks">Retrieve books</b-button><br><br>
          <p v-if="books.length > 0">Here are all books: </p>
          <p v-show="books.length <= 0">No books in the system</p>
          <div v-for="book in books" :key="book._id">
            {{ book.name }}
          </div>
          <b-button variant="dark" @click="deleteBooks">Delete books</b-button><br><br>
          <p>{{message}}</p>
        </b-col>
        <b-col>
          <div class="specificBook mb-5">
            <isbn-input @submitIsbn="getBook" button-message="Retrieve Book"></isbn-input>
            <p v-if="book.name">Book Name: {{ book.name }}</p>
            <p v-else>No book found</p>
          </div>
          <div class="specificBook">
            <isbn-input @submitIsbn="deleteBook" button-message="Delete Book"></isbn-input>
            <p v-if="deletedMessage.length > 1">{{ deletedMessage }}</p>
            <p v-else>Error deleting book</p>
          </div>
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
      deletedMessage: ''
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
        console.log(error.message)
      }
    }
  }

}
</script>

<style>
@import "../global.css";
</style>
