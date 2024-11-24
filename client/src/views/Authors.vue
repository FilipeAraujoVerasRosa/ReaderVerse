<template>
  <b-container fluid id="authors" class="mt-4">
    <b-row>
      <b-col cols="5">
        <create-author></create-author>
      </b-col>
      <b-col cols="7">
        <b-row class="author-input mb-5 m-auto">
          <b-row class="retrieve-author m-auto p-2">
            <b-button size="lg" class="mb-3" variant="dark" @click="getAuthors">Retrieve authors</b-button>
            <p v-if="clickedAuthors && authors.length <= 0">No author in the system</p>
          </b-row>
          <b-row class="author-info m-auto mt-3 mb-2">
            <div v-for="author in authors" :key="author._id">
              <b-row>
                <b-col cols="10 d-flex text-align-left">
                  <p><span>
                    <router-link style="text-decoration: none; color: inherit;" :to="`/author/${author._id}`">
                      {{ author.fullname }}
                    </router-link>
                  </span>- {{ author.bio }}
                  </p>
                </b-col>
                <b-col>
                  <b-button size="sm" variant="danger" @click="deleteAuthor(author._id)">x</b-button>
                </b-col>
              </b-row>
            </div>
          </b-row>
          <b-row class="delete-authors m-auto p-2">
            <b-button size="lg" class="mb-3" variant="dark" @click="deleteAuthors">Delete authors</b-button>
            <p>{{deleteAuthorsMessage}}</p>
          </b-row>
        </b-row>
      </b-col>
    </b-row>
  </b-container>
</template>

<script>

import { Api } from '@/Api'
import AuthorName from '@/components/AuthorInput.vue'
import CreateAuthor from '@/components/CreateAuthor.vue'

export default {
  name: 'authors',
  components: [CreateAuthor, AuthorName],
  data() {
    return {
      authors: [],
      author: '',
      getAuthorsMessage: '',
      deleteAuthorsMessage: '',
      clickedAuthors: false
    }
  },
  methods: {
    async getAuthors() {
      try {
        const response = await Api.get('/authors/v1')
        console.log(response)
        this.authors = response.data.Authors
        this.clickedAuthors = true
      } catch (error) {
        console.log(error)
        this.authors = []
      }
    },
    async deleteAuthors() {
      try {
        await Api.delete('/authors/v1')
        this.deleteAuthorsMessage = 'All authors deleted sucessfully'
      } catch (error) {
        console.log(error)
        this.deleteAuthorsMessage = 'Error deleting authors'
      }
    },
    async getAuthor(name) {
      try {
        console.log(`${name}`)
        const response = await Api.get(`/authors/v1/name/${name}`)
        this.author = response.data
      } catch (error) {
        console.log(error)
        this.author = ''
      }
    },
    async deleteAuthor(id) {
      try {
        console.log(`${id}`)
        await Api.delete(`/authors/v1/${id}`)
        this.authors = this.authors.filter(author => author._id !== id)
      } catch (error) {
        console.log(error)
        this.deleteAuthorMessage = 'Error deleting author'
      }
    }
  }
}
</script>

<style>
@import "../global.css";
</style>
