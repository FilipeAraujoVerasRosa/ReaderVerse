<template>
    <div>
      <div class="booklists-section">
        <div class="d-flex justify-content-between align-items-center">
          <h3>{{ bookList.name }}</h3>
          <!-- Optional buttons can go here, like "Add Book" -->
        </div>

        <div>
          <div class="booklist" v-for="book in bookList.books" :key="book._id">
            <div class="d-flex justify-content-between align-items-center">
              <!-- Book name -->
              <div class="booklist-title">{{ book.name }}</div>
              <!-- Add dropdown for options like delete/edit -->
              <b-dropdown id="dropdown-dots" right text="⋮" variant="link" boundary="viewport">
                <b-dropdown-item @click="deleteBook(book.isbn)">Delete</b-dropdown-item>
                <!-- Add any additional book actions here -->
              </b-dropdown>
            </div>
          </div>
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
      message: ''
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
          this.message = 'Booklist loaded successfully'
        } else {
          this.message = 'No books found in this list'
        }
      } catch (error) {
        console.error(error)
        this.message = 'Error fetching booklist'
      }
      console.log(this.message)
    },
    async deleteBook(bookIsbn) {
      try {
        await Api.delete(`/users/v1/${this.$route.params.username}/bookLists/${this.$route.params.bookListid}`, { isbn: bookIsbn })
        this.bookList.books = this.bookList.books.filter(book => book.isbn !== bookIsbn)
        this.message = 'Book deleted successfully'
      } catch (error) {
        console.error('Error deleting the book', error)
        this.message = 'Error deleting the book'
      }
    }
  }
}
</script>

<style>
@import '../global.css';
</style>
