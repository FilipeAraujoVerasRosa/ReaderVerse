<template>
  <b-container>
    <div class="profile-info mt-2">
      <b-row class="profileBar">
        <b-col cols="sm-2">
          <b-row class="mb-3">
            <b-img id="icon" src="/images/user_icon_001.jpg" fluid></b-img>
          </b-row>
          <b-row>
            <p style="font-size: small;">Birthdate: {{ formatDate(author.birthdate) }}</p>
            <p v-if="author.deathdate" style="font-size: small;">Death date: {{ formatDate(author.deathdate) }}</p>
          </b-row>
        </b-col>
        <b-col cols="sm-10 mt-2">
          <div class="bio">
            <h2 class="username" style="place-self: center; font-size: larger;" >{{ author.fullname }}</h2>
            <p class="userBio">Bio: {{ author.bio }}</p>
          </div>
        </b-col>
      </b-row>
    </div>
    <b-row>
      <div class="booklists-section">
        <div class="d-flex justify-content-between align-items-center mt-2">
          <h3 class="booklist-title">Books:</h3>
        </div>
        <div v-for="book in author.books" :key="book._id" class="booklist">
          <div class="d-flex justify-content-between align-items-center">
            <p>
              <span>
                <router-link style="text-decoration: none; color: black;" :to="`/book/${book.isbn}`">
                  {{ book.name }}
                </router-link>
              </span> :   <span v-for="(paragraph, index) in book.synopsis" :key="index"> {{ paragraph }}</span>
            </p>
          </div>
        </div>
      </div>
    </b-row>
  </b-container>
</template>

<script>
import { Api } from '@/Api'

export default {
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
