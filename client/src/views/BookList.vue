<template>
  <div>
    <div class="booklists-section mt-3">
      <div class="d-flex justify-content-between align-items-center mb-2">
        <h3 class="created-booklist">{{ bookList.name }}</h3>
        <b-button p-2 variant="dark" class="btn_message" @click="showModal = true">Add Book</b-button>
      </div>

      <div>
        <div class="booklist" v-for="book in bookList.books" :key="book._id">
          <div class="d-flex justify-content-between align-items-center">
            <div class="book-details">
              <div class="booklist-title">
                <router-link style="text-decoration: none; color: inherit;" :to="`/book/${book.isbn}`">
                  {{ book.name }}
                </router-link></div>
              <div class="book-author" v-for="author in book.authors" :key="author.fullname">
                <router-link style="text-decoration: none; color: inherit;" :to="`/author/${author._id}`">
                  {{ author.fullname }}
                </router-link>
              </div>
              <div class="book-publication-date">{{ formatDate(book.publication_date) }}</div>
              <div class="book-genre">{{ getGenres(book.genre) }}</div>
              <div class="book-synopsis">
                <div v-for="(paragraph, index) in book.synopsis" :key="index" class="book-synopsis-paragraph">
                  {{ paragraph }}
                </div>
              </div>
            </div>
            <b-dropdown id="dropdown-dots" right text="⋮" variant="link" boundary="viewport">
              <b-dropdown-item @click="deleteBook(book.isbn)">Delete</b-dropdown-item>
            </b-dropdown>
          </div>
        </div>
      </div>

      <b-modal v-model="showModal" title="Add Book by ISBN" @ok="addBook">
        <div class="form-group">
          <label for="isbn">Enter ISBN</label>
          <input type="text" class="form-control" v-model="newBookIsbn" id="isbn" placeholder="Enter ISBN">
        </div>
      </b-modal>

      <div v-if="message">
        <b-modal v-model="message">
          <p>{{ this.message }}</p>
        </b-modal>

      </div>

    </div>
  </div>
</template>

<script>
import { Api } from '@/Api'

export default {
  data() {
    return {
      bookList: {
        name: '',
        books: []
      },
      message: '',
      showModal: false,
      newBookIsbn: ''
    }
  },
  async mounted() {
    await this.fetchBookList()
  },
  methods: {
    async fetchBookList() {
      try {
        const response = await Api.get(`/users/v1/${this.$route.params.username}/bookLists/${this.$route.params.bookListid}`)
        this.bookList = response.data

        if (this.bookList.books.length > 0) {
          console.log(this.bookList.books)
        } else {
          this.message = 'No books found in this list'
        }
      } catch (error) {
        console.error(error)
        this.message = 'Error fetching booklist'
      }
      console.log(this.message)
    },
    async addBook() {
      try {
        const response = await Api.post(`/users/v1/${this.$route.params.username}/bookLists/${this.$route.params.bookListid}/books`, { isbn: this.newBookIsbn })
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
    async deleteBook(bookIsbn) {
      try {
        console.log(bookIsbn)
        await Api.delete(`/users/v1/${this.$route.params.username}/bookLists/${this.$route.params.bookListid}/books/${bookIsbn}`)
        this.bookList.books = this.bookList.books.filter(book => book.isbn !== bookIsbn)
        this.message = 'Book deleted successfully'
      } catch (error) {
        console.error('Error deleting the book', error)
        this.message = 'Error deleting the book'
      }
    },
    formatDate(date) {
      const formattedDate = new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
      return formattedDate
    },

    getAuthorNames(authors) {
      if (Array.isArray(authors)) {
        return authors.map(author => author.fullname).join(', ')
      }
      return 'Unknown Author'
    },

    getGenres(genres) {
      if (Array.isArray(genres)) {
        return genres.join(', ')
      }
      return 'Unknown Genre'
    }
  }
}
</script>

<style>
@import '../global.css';
</style>
