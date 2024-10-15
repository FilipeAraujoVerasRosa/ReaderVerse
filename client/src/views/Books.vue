<template>
      <b-container fluid><br>
        <h1>Our book app</h1><br>
          <b-row>
            <b-col>
              <create-book></create-book>
            </b-col>
            <b-col>
              <update-book></update-book>
            </b-col>
            <b-col>
              <partial-update-book></partial-update-book>
            </b-col>
            <b-col>
              <b-button variant="primary" @click="getBooks">Retrieve books</b-button><br><br>
              <p v-if="books.length > 0">Here are all books: </p>
              <p v-show="books.length <= 0">No books in the system</p>
              <div v-for="book in books" :key="book._id">
                {{ book.name }}
              </div>
            </b-col>
            <b-col>
              <b-button variant="primary" @click="deleteBooks">Delete books</b-button><br><br>
              <p>{{message}}</p>
            </b-col>
            <b-col>
              <b-button variant="primary" @click="getBook(isbn)">Retrieve book</b-button><br><br>
              <isbn-input @update:isbn="isbn = $event"></isbn-input><br><br>
              <p v-if="book.name">Book Name: {{ book.name }}</p>
              <p v-else>No book found</p>
            </b-col>
            <b-col>
              <b-button variant="primary" @click="deleteBook(isbn)">Delete book</b-button><br><br>
              <isbn-input @update:isbn="isbn = $event"></isbn-input><br><br>
              <p v-if="deletedMessage.length > 1">{{ deletedMessage }}</p>
              <p v-else>Error deleting book</p>
            </b-col>
          </b-row>
      </b-container>
</template>

<script>
// @ is an alias to /src
import { Api } from '@/Api'
import IsbnInput from '../components/IsbnInput.vue'
import CreateBook from '@/components/CreateBook.vue'
import UpdateBook from '@/components/UpdateBook.vue'
import PartialUpdateBook from '@/components/PartialUpdateBook.vue'

export default {
  components: { CreateBook, IsbnInput, UpdateBook, PartialUpdateBook },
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
        console.log(error)
      }
    },
    async deleteBooks() {
      try {
        await Api.delete('/books/v1')
        this.message = 'All books deleted sucessfully'
      } catch (error) {
        this.message = 'Error deleting books'
        console.log(error)
      }
    },
    async getBook(isbn) {
      try {
        console.log(`${isbn}`)
        const response = await Api.get(`/books/v1/${isbn}`)
        this.book = response.data
      } catch (error) {
        this.book = ''
        console.log(error)
      }
    },
    async deleteBook(isbn) {
      try {
        await Api.delete(`/books/v1/${isbn}`)
        this.deletedMessage = 'Book deleted successfully'
      } catch (error) {
        console.log(error)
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
