<template>
    <div class="search-page">
        <b-row class="mt-3">
        <b-col sm="6 mb-3">
        <b-row class="author-input m-auto">
          <b-row class="retrieve-author m-auto mb-3 mt-3">
            <b-col md="5">
              <b-button v-if="fullname.length == 0 && AuthorPageCounter.length == 0" size="lg" class="mb-3" variant="dark" @click="getAuthors">Retrieve all authors</b-button>
              <b-button v-else size="lg" class="mb-3" variant="dark" @click="getAuthorsWithQuery(fullname, AuthorPageCounter)">Retrieve author</b-button>
            </b-col>
            <b-col>
              <b-form-input size="sm" placeholder="Search" v-model="fullname"></b-form-input>
              <b-form-input size="sm" placeholder="Page" v-model="AuthorPageCounter" class="mt-3"></b-form-input>
            </b-col>
          </b-row>
          <b-row class="author-info m-auto mt-3 mb-2">
            <p v-if="clickedAuthors && authors.length <= 0">No author in the system</p>
            <div v-for="author in authors" :key="author._id">
              <b-row>
                <b-col md="10">
                  <p><span>
                    <router-link style="text-decoration: none; color: green;" :to="`/author/${author._id}`">
                      {{ author.fullname }}
                    </router-link>
                  </span> - {{ author.bio }}
                  </p>
                </b-col>
              </b-row>
            </div>
          </b-row>
        </b-row>
    </b-col>
    <b-col sm="6">
        <b-row class="book-input m-auto">
          <b-row class="retrieve-book m-auto mb-3 mt-3">
            <b-col md="5">
              <b-button v-if="title.length == 0 && BookPageCounter.length == 0" size="lg" class="mb-3" variant="dark" @click="getBooks">Retrieve all books</b-button>
              <b-button v-else size="lg" class="mb-3" variant="dark" @click="getBooksWithQuery(title, BookPageCounter)">Retrieve book</b-button>
            </b-col>
            <b-col>
              <b-form-input size="sm" placeholder="Search" v-model="title"></b-form-input>
              <b-form-input size="sm" placeholder="Page" v-model="BookPageCounter" class="mt-3"></b-form-input>
            </b-col>
          </b-row>
          <b-row class="book-info m-auto mt-3 mb-2">
            <p v-if="clickedBooks && books.length <= 0">No book in the system</p>
            <div v-for="book in books" :key="book._id">
                <b-row>
                <b-col md="10">
                  <p>
                    <span>
                      <router-link style="text-decoration: none; color: green;" :to="`/book/${book.isbn}`">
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
                <b-col md="2">
                    <b-dropdown id="dropdown-dots" right text="⋮" variant="link">
                        <b-dropdown-item @click="addBookToTBR(book)">To Be Read</b-dropdown-item>
                        <b-dropdown-item @click="addBookToCR(book)">Currently Reading</b-dropdown-item>
                        <b-dropdown-item v-for="bookList in bookLists" :key="bookList._id" @click="addBookToBooklist(bookList, book)">{{ bookList.name }}</b-dropdown-item>
                    </b-dropdown>
                </b-col>
              </b-row>
            </div>
          </b-row>
        </b-row>
      </b-col>
    </b-row>
    </div>
</template>

<script>
import { Api } from '@/Api'

export default {
  data() {
    return {
      authors: [],
      author: '',
      fullname: '',
      AuthorPageCounter: '',
      getAuthorsMessage: '',
      clickedAuthors: false,
      books: [],
      book: '',
      title: '',
      BookPageCounter: '',
      clickedBooks: false,
      username: localStorage.getItem('currentUser'),
      user: {},
      bookLists: []
    }
  },
  async mounted() {
    await this.fetchUserDetails()
  },
  methods: {
    async fetchUserDetails() {
      try {
        const response = await Api.get(`/users/v1/${this.username}`)
        this.user = response.data.user

        const bookListsLink = response.data.links.href
        const bookListsResponse = await Api.get(bookListsLink)

        if (bookListsResponse.data.length > 0) {
          this.bookLists = bookListsResponse.data[0].bookLists
          console.log(this.bookLists)
          this.message = 'Booklists loaded successfully'
        } else {
          this.message = 'No booklists found for this user'
        }
      } catch (error) {
        console.error(error)
        this.message = 'Error fetching user details or booklists'
      }
      console.log(this.message)
    },
    async getAuthors() {
      try {
        const response = await Api.get('/authors/v1')
        console.log(response)
        this.authors = response.data.Authors
        this.clickedAuthors = true
      } catch (error) {
        console.log(error)
        this.authors = []
      }
    },
    async getAuthorsWithQuery(fullname, page) {
      try {
        let response = ''
        if (page.length === 0) {
          response = await Api.get(`/authors/v1?name=${fullname}`)
        } if (fullname.length === 0) {
          response = await Api.get(`/authors/v1?page=${fullname}`)
        } else {
          response = await Api.get(`/authors/v1?fullname=${fullname}&page=${page}`)
        }
        this.authors = response.data.Authors
        this.clickedAuthor = true
        console.log(response.data.Authors)
      } catch (error) {
        this.authors = []
        console.log(error)
      }
    },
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
    async addBookToBooklist(booklist, book) {
      try {
        const response = await Api.post(`/users/v1/${this.username}/bookLists/${booklist._id}/books`, { isbn: book.isbn })
        this.bookList = response.data
        console.log(this.bookList)
        this.message = 'Book added successfully'
        this.showModal = false
        this.newBookIsbn = ''
      } catch (error) {
        console.error('Error adding the book', error)
        this.message = 'Error adding the book'
      }
    },
    async addBookToTBR(book) {
      try {
        const response = await Api.post(`/users/v1/${this.username}/tbrList/books`, { isbn: book.isbn })
        this.bookList = response.data
        console.log(this.bookList)
        this.message = 'Book added successfully'
        this.showModal = false
        this.newBookIsbn = ''
      } catch (error) {
        console.error('Error adding the book', error)
        this.message = 'Error adding the book'
      }
    },
    async addBookToCR(book) {
      try {
        const response = await Api.post(`/users/v1/${this.username}/currentReadList/books`, { isbn: book.isbn })
        this.bookList = response.data
        console.log(this.bookList)
        this.message = 'Book added successfully'
        this.showModal = false
        this.newBookIsbn = ''
      } catch (error) {
        console.error('Error adding the book', error)
        this.message = 'Error adding the book'
      }
    }
  }
}
</script>

<style>
@import "../global.css";
</style>
