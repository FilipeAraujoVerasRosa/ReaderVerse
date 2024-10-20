<template>
  <b-container fluid><br>
    <b-row>
      <b-col>
        <create-author></create-author>
      </b-col>
      <b-col>
        <b-row class="specificAuthor mb-5" style="max-width: 600px; margin: 0 auto;">
          <b-button size="lg" class="mb-3" variant="dark" @click="getAuthors">Retrieve authors</b-button>
          <p v-if="authors.length > 0">Here are all authors: </p>
          <p v-show="authors.length <= 0">No authors in the system</p>
          <div v-for="author in authors" :key="author._id">
            {{ author.fullname }}
          </div>
        </b-row>
        <b-row class="specificAuthor" style="max-width: 600px; margin: 0 auto;">
          <b-button size="lg" class="mb-5" variant="dark" @click="deleteAuthors()">Delete authors</b-button>
          <p>{{message}}</p>
        </b-row>
      </b-col>
      <b-col>
        <b-row class="specificAuthor mb-4" style="max-width: 600px; margin: 0 auto;">
          <author-input class="mt-3 mb-3" @submitId="getAuthor" button-message="Retrieve Author"></author-input>
          <p v-if="author.fullname">Author name: {{ author.fullname }}</p>
          <p v-else>No author found</p>
        </b-row>
        <b-row class="specificAuthor mb-4" style="max-width: 600px; margin: 0 auto;">
          <author-input class="mt-3 mb-3" @submitId="deleteAuthor" button-message="Delete Author"></author-input><br>
          <p v-if="deletedMessage.length > 1">{{ deletedMessage }}</p>
          <p v-else>Error deleting book</p>
        </b-row>
      </b-col>
    </b-row>
  </b-container>
</template>

<script>

import { Api } from '@/Api'
import AuthorInput from '@/components/AuthorInput.vue'
import CreateAuthor from '@/components/CreateAuthor.vue'

export default {
  name: 'authors',
  components: [CreateAuthor, AuthorInput],
  data() {
    return {
      authors: [],
      author: '',
      message: '',
      deletedMessage: ''
    }
  },
  // TODO: fix create author function
  methods: {
    async getAuthors() {
      try {
        console.log('Post authors first')
        const response = await Api.get('/authors/v1')
        console.log(response)
        this.authors = response.data.Authors
      } catch (error) {
        this.authors = []
        console.log('Failed to get authors', error)
      }
    },
    async deleteAuthors() {
      try {
        await Api.delete('/authors/v1')
        this.message = 'All authors deleted sucessfully'
      } catch (error) {
        this.message = 'Error deleting authors'
        console.log(error)
      }
    },
    async getAuthor(id) {
      try {
        console.log(`${id}`)
        const response = await Api.get(`/authors/v1/${id}`)
        this.author = response.data
      } catch (error) {
        this.author = ''
        console.log(error.message)
      }
    },
    async deleteAuthor(id) {
      try {
        await Api.delete(`/authors/v1/${id}`)
        this.deletedMessage = 'Author deleted successfully'
      } catch (error) {
        console.log(error.message)
      }
    }
  }
}
</script>

<style>
@import "../global.css";
</style>
