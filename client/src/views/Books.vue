<template>
  <b-container fluid id="books" class="mt-3">
    <b-row>
      <b-col sm="5">
        <create-book></create-book>
      </b-col>
      <b-col sm="7">
        <b-row class="book-input m-auto">
          <b-row class="retrieve-book m-auto mb-3 mt-3">
            <b-col md="4">
              <b-button v-if="title.length == 0 && page.length == 0" size="lg" class="mb-3" variant="dark" @click="getBooks">Retrieve all books</b-button>
              <b-button v-else size="lg" class="mb-3" variant="dark" @click="getBooksWithQuery(title, page)">Retrieve book</b-button>
            </b-col>
            <b-col>
              <b-form-input size="sm" placeholder="Search" v-model="title"></b-form-input>
              <b-form-input size="sm" placeholder="Page" v-model="page" class="mt-3"></b-form-input>
            </b-col>
          </b-row>
          <b-row class="book-info m-auto mt-3 mb-2">
            <p v-if="clickedBooks && books.length <= 0">No book in the system</p>
            <div v-for="book in books" :key="book._id">
              <b-row>
                <b-col md="10">
                  <p>
                    <span>
                      <router-link style="text-decoration: none; color: darkgreen;" :to="`/book/${book.isbn}`">
                        {{ book.name }}
                      </router-link>
                    </span>
                    <span>
                      <div v-for="(paragraph, index) in book.synopsis" :key="index" class="book-synopsis-paragraph">
                        {{ paragraph }}
                      </div>
                    </span>
                  </p>
                </b-col>
                <b-col class="delete">
                  <b-button size="sm" variant="danger" @click="deleteBook(book.isbn)">x</b-button>
                </b-col>
              </b-row>
            </div>
          </b-row>
          <b-row class="delete-books m-auto p-4">
            <b-button size="lg" class="mb-3" variant="dark" @click="deleteBooks">Delete all books</b-button>
            <p>{{deleteBooksMessage}}</p>
          </b-row>
        </b-row>
      </b-col>
    </b-row>
  </b-container>
</template>

<script>
// @ is an alias to /src
import { Api } from '@/Api'
import CreateBook from '@/components/CreateBook.vue'

export default {
  components: { CreateBook },
  name: 'Book',
  data() {
    return {
      books: [],
      book: '',
      title: '',
      page: '',
      deleteBooksMessage: '',
      deleteBookMessage: '',
      clickedBooks: false
    }
  },
  methods: {
    async getBooks() {
      try {
        const response = await Api.get('/books/v1')
        this.books = response.data.Books
        this.clickedBooks = true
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
      } catch (error) {
        this.book = ''
        console.log(error.message)
      }
    },
    async deleteBook(isbn) {
      try {
        console.log(`Delete book with id ${isbn}`)
        await Api.delete(`/books/v1/${isbn}`)
        this.books = this.books.filter(book => book.isbn !== isbn)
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
