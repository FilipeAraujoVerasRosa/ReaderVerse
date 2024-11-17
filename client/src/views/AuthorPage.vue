<template>
    <b-container>
      <b-row>
        <b-col sm class="author-info">
          <h1 class="authorName">{{ author.fullname }}</h1>
          <p>{{ author.bio }}</p>
          <p>Birthdate: {{ author.birthdate }}</p>
          <p>Death date: {{ author.deathDate }}</p>

        </b-col>
        <b-col sm class="book-input">
            <isbn-input class="mt-3 mb-3" @submitIsbn="addBookToAuthor" button-message="Add Book"></isbn-input>
        </b-col>
      </b-row>
      <b-row>
        <span v-for="(book, index) in author.books" :key="book.isbn">
            <router-link style="text-decoration: none; color: inherit;" :to="`/book/${book.isbn}`">
            {{ book.name }} </router-link>
            <span v-if="index < author.books.length - 1">, </span>
          </span>
      </b-row>
    </b-container>
</template>

<script>
import { Api } from '@/Api'
import IsbnInput from '../components/IsbnInput.vue'

export default {
  components: { IsbnInput },
  data() {
    return {
      author: {},
      message: ''
    }
  },
  async mounted() {
    await this.fetchAuthorData()
  },
  methods: {
    async fetchAuthorData() {
      try {
        const response = await Api.get(`/authors/v1/${this.$route.params.authorId}`)
        this.author = response.data

        if (this.author > 0) {
          console.log(this.author)
          this.message = 'Author loaded successfully'
        } else {
          this.message = 'No author found'
        }
      } catch (error) {
        console.error(error)
        this.message = 'Error fetching author'
      }
      console.log(this.message)
    },
    async addBookToAuthor(isbn) {
      try {
        const response = await Api.post(`/authors/v1/${this.$route.params.authorId}/books/${isbn}`)
        this.author = response.data

        if (this.author > 0) {
          console.log(this.author)
          this.message = 'Author loaded successfully'
        } else {
          this.message = 'No author found'
        }
      } catch (error) {
        console.error(error)
        this.message = 'Error fetching author'
      }
      console.log(this.message)
    }
  }
}
</script>

<style>
@import '../global.css';
</style>
