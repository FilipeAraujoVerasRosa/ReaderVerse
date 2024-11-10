<template>
    <div>
        <div class="d-flex justify-content-between align-items-center">
            <div class="book-details">
              <div class="booklist-title">{{ book.name }}</div>
              <div class="book-author">
                <span v-for="(author, index) in book.authors" :key="author._id">
                    <router-link style="text-decoration: none; color: inherit;" :to="`/author/${author._id}`">
                    {{ author.fullname }}
                    </router-link>
                    <span v-if="index < book.authors.length - 1">, </span>
                </span>
              </div>
              <div class="book-publication-date">{{ formatDate(book.publication_date) }}</div>
              <div class="book-genre">{{ getGenres(book.genre) }}</div>
              <div class="book-synopsis">{{ book.synopsis }}</div>
            </div>
          </div>
    </div>
</template>

<script>
import { Api } from '@/Api'

export default {
  data() {
    return {
      book: {},
      message: ''
    }
  },
  async mounted() {
    await this.fetchBookData()
  },
  methods: {
    async fetchBookData() {
      try {
        const response = await Api.get(`/books/v1/${this.$route.params.bookIsbn}`)
        this.book = response.data

        if (this.book > 0) {
          console.log(this.books)
          this.message = 'Book loaded successfully'
        } else {
          this.message = 'No book found'
        }
      } catch (error) {
        console.error(error)
        this.message = 'Error fetching book'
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

    formatDate(date) {
      const formattedDate = new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
      return formattedDate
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
