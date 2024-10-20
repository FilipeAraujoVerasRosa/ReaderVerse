<template>
        <b-container fluid id="pages" class="mt-5 mb-0"><br>
            <b-row id="rowAuthor">
              <b-col>
                <create-author></create-author>
              </b-col>
              <b-col>
                <b-row class="specificAuthor mb-5 justify-content-center" style="max-width: 600px; margin: 0 auto;">
                  <b-button size="lg" class="mb-3" variant="dark" @click="getAuthors()">Retrieve authors</b-button>
                  <p id="pAuthor" v-if="authors.length > 0">Here are all authors: </p>
                  <p id="pAuthor" v-show="authors.length <= 0">No authors in the system</p>
                  <div v-for="author in authors" :key="author._id">
                    {{ author.fullname }}
                  </div>
                </b-row>
                <b-row class="specificAuthor justify-content-center" style="max-width: 600px; margin: 0 auto;">
                  <b-button size="lg" class="mb-5" variant="dark" @click="deleteAuthors()">Delete authors</b-button><br><br>
                  <p id="pAuthor">{{message}}</p>
                </b-row>
              </b-col>
              <b-col>
                <b-row class="specificAuthor mb-4 justify-content-center" style="max-width: 600px; margin: 0 auto;">
                  <b-button size="lg" class="mb-3" variant="dark" @click="getAuthor(id)">Retrieve Author</b-button><br>
                  <author-input class="mt-3" @update:id="id = $event"></author-input><br>
                  <p id="pAuthor" v-if="author.fullname">Author name: {{ author.fullname }}</p>
                  <p id="pAuthor" v-else>No author found</p>
                </b-row>
                <b-row class="specificAuthor mb-4 justify-content-center" style="max-width: 600px; margin: 0 auto;">
                  <b-button size="lg" class="mb-3" variant="dark" @click="deleteAuthor(id)">Delete author</b-button><br>
                  <author-input class="mt-3" @update:id="id = $event"></author-input><br>
                  <p id="pAuthor" v-if="deletedMessage.length > 1">{{ deletedMessage }}</p>
                  <p id="pAuthor" v-else>Error deleting book</p>
                </b-row>
              </b-col>
              <b-col>
                <put-author></put-author>
              </b-col>
            </b-row>
        </b-container>
</template>

<script>

import { Api } from '@/Api'
import AuthorInput from '@/components/AuthorInput.vue'
import CreateAuthor from '@/components/CreateAuthor.vue'
import PutAuthor from '../components/PutAuthor.vue'

export default {
  name: 'authors',
  components: [CreateAuthor, AuthorInput, PutAuthor],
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
