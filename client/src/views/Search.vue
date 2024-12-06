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
            <p>{{authorMessage}}</p>
            <div v-for="author in authors" :key="author._id">
              <b-row>
                <b-col md="10">
                  <p><span>
                    <router-link style="text-decoration: none; color: darkgreen;" :to="`/author/${author._id}`">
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
            <p>{{ bookMessage }}</p>
            <div v-for="book in books" :key="book._id">
                <b-row>
                <b-col md="9">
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
                <b-col md="3">
                  <b-button variant="dark" @click="addToBooklistModal(book)">Add to booklist</b-button>
                </b-col>
              </b-row>
            </div>
              <b-modal v-model="isModalVisible" :title='`Add ${this.chosenBook.name} to bookList`' @ok="addBookToChosenBookLists()" @cancel="cancelModal">
                <div v-for="booklist in bookLists" :key="booklist._id">
                  <input type="checkbox" :id="`${booklist._id}`" v-model="chosenBookLists" :value="`${booklist._id}`">
                  <label :for="`${booklist._id}`">{{ booklist.name }}</label>
                </div>
              </b-modal>
              <b-modal v-model="isResponseModalVisible" :title='`${this.blmessage}`'>
                <p v-if="chosenBookLists.length === 0">Please choose at least one booklist</p>
                <p v-else-if="added">You can check your booklists in the profile page</p>
                <p v-else>The book is already in one of the booklists chosen</p>
              </b-modal>
              <b-modal
                id="login-modal"
                v-model="isLoginModalVisible"
                title="Login Required"
                ok-title="Go to Login"
                @ok="redirectToLogin"
                >
                <p class="my-2">You must be logged in to add have access to your booklists. Please log in first.</p>
              </b-modal>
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
      authorMessage: '',
      books: [],
      book: '',
      title: '',
      BookPageCounter: '',
      clickedBooks: false,
      bookMessage: '',
      username: localStorage.getItem('currentUser'),
      user: {},
      bookLists: [],
      blmessage: '',
      addedBook: '',
      isModalVisible: false,
      isResponseModalVisible: false,
      isLoginModalVisible: false,
      added: false,
      chosenBook: '',
      chosenBookLists: []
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
        if (this.authors.length === 0) {
          this.authorMessage = 'No authors found'
        }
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
        if (this.authors.length === 0) {
          this.authorMessage = 'No authors found'
        }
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
        if (this.books.length === 0) {
          this.bookMessage = 'No books found'
        }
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
        if (this.books.length === 0) {
          this.bookMessage = 'No books found'
        }
        console.log(response.data)
      } catch (error) {
        this.books = []
        console.log(error)
      }
    },
    async addBookToBooklist(booklistId, book) {
      try {
        const response = await Api.post(`/users/v1/${this.username}/bookLists/${booklistId}/books`, { isbn: book.isbn })
        this.bookList = response.data
        console.log(this.bookList)
        this.showModal = false
        this.newBookIsbn = ''
        this.addedBook = book
        this.added = true
        this.blmessage = `${this.chosenBook.name} was added to the booklists`
      } catch (error) {
        console.error('Error adding the book', error)
        this.added = false
        this.blmessage = `${this.chosenBook.name} was not added to booklist`
        console.log(this.added)
      }
    },
    async addToBooklistModal(book) {
      const username = localStorage.getItem('currentUser')
      if (!username) {
        this.isLoginModalVisible = true
        return
      }
      this.chosenBook = book
      this.isModalVisible = true
    },
    addBookToChosenBookLists() {
      try {
        if (this.chosenBookLists.length > 0) {
          for (const list of this.chosenBookLists) {
            if (list === 'tbrList') {
              this.addBookToTBR(this.chosenBook)
            } else if (list === 'crList') {
              this.addBookToCR(this.chosenBook)
            } else {
              this.addBookToBooklist(list, this.chosenBook)
            }
          }
        } else {
          this.blmessage = 'No booklist was chosen'
        }
        this.isResponseModalVisible = true
      } catch (error) {
        this.blmessage = 'Error adding book to booklist'
        console.log(error)
      }
    },
    cancelModal() {
      console.log('canceled')
    },
    redirectToLogin() {
      this.$router.push('/login')
    }
  }
}
</script>

<style>
@import "../global.css";
</style>
