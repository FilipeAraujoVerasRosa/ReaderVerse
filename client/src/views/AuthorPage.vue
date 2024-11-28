<template>
    <b-container>
      <b-row>
        <b-col sm class="author-info">
          <h1 class="authorName">{{ author.fullname }}</h1>
          <p>Birthdate: {{ formatDate(author.birthdate) }}</p>
          <p v-if="author.deathdate">Death date: {{ formatDate(author.deathdate) }}</p>
          <p>{{ author.bio }}</p>
        </b-col>
      </b-row>
      <b-row>
        <div v-for="book in author.books" :key="book._id">
            <router-link  style="text-decoration: none; color: inherit; font-size: 25px;" :to="`/book/${book.isbn}`">
            {{ book.name }}</router-link>
        </div>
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
      author: {
        fullname: '',
        birthdate: '',
        deathdate: '',
        bio: '',
        books: []
      },
      message: ''
    }
  },
  async mounted() {
    await this.fetchAuthorData()
  },
  methods: {
    async fetchAuthorData() {
      try {
        const response = await Api.get(`/authors/v1/${this.$route.params.authorId}/books`)
        this.author = response.data
        console.log(this.author)

        if (this.author > 0) {
          console.log(this.author)
          this.message = 'Author loaded successfully'
        } else {
          this.message = 'No author found'
        }

        if (this.author.books > 0) {
          console.log(this.author.books)
          this.message = 'Books loaded successfully'
        } else {
          this.message = 'No books found'
        }
      } catch (error) {
        console.error(error)
        this.message = 'Error fetching book'
      }
      console.log(this.message)
    },
    formatDate(date) {
      const formattedDate = new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
      return formattedDate
    }
  }
}
</script>

<style>
@import '../global.css';
</style>
