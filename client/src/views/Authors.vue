<template>
    <div>
        <b-container fluid><br>
            <h1>Our Authors page</h1><br>
            <b-row>
              <b-col>
                <create-author></create-author>
              </b-col>
              <b-col>
                <b-button variant="primary" class="btn_message" @click="getAuthors()">Retrieve authors</b-button>
                <p v-if="authors.length > 0">Here are all authors: </p>
                <p v-show="authors.length <= 0">No authors in the system</p>
                <div v-for="author in authors" :key="author._id">
                  {{ author.fullname }}
                </div>
              </b-col>
              <b-col>
                <b-button variant="primary" class="btn_message" @click="deleteAuthors()">Delete authors</b-button>
                <p>{{message}}</p>
              </b-col>
              <b-col>
                <b-button variant="primary" @click="getAuthor(id)">Retrieve Author</b-button><br><br>
                <author-input @update:id="id = $event"></author-input><br>
                <p v-if="author.fullname">Author name: {{ author.fullname }}</p>
                <p v-else>No author found</p>
              </b-col>
              <b-col>
              <b-button variant="primary" @click="deleteAuthor(id)">Delete author</b-button><br><br>
              <author-input @update:id="id = $event"></author-input><br>
              <p v-if="deletedMessage.length > 1">{{ deletedMessage }}</p>
              <p v-else>Error deleting book</p>
            </b-col>
            </b-row>
        </b-container>
    </div>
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
.btn_message{
    margin-bottom: 1em;
}
</style>
