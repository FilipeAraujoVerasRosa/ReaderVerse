<template>
  <b-container fluid id="authors" class="mt-4">
    <b-row>
      <b-col>
        <create-author></create-author>
      </b-col>
      <b-col>
        <b-row class="author-input mb-5 m-auto">
          <b-button v-if="fullname.length == 0 && page.length == 0" size="lg" class="mb-3" variant="dark" @click="getAuthors">Retrieve all authors</b-button>
          <b-button v-else size="lg" class="mb-3" variant="dark" @click="getAuthorsWithQuery(fullname, page)">Retrieve Authors</b-button>
          <b-row class="m-auto">
            <b-form-input size="sm" placeholder="Search" v-model="fullname"></b-form-input>
          </b-row>
          <b-row class="book-input mb-3 mt-2 m-auto">
            <b-form-input size="sm" placeholder="Page" v-model="page"></b-form-input>
          </b-row>
          <p v-if="clickedAuthors && authors.length <= 0">No author in the system</p>
          <p v-else-if="clickedAuthors && authors">{{getAuthorsMessage}}</p>
          <div v-for="author in authors" :key="author._id">
            <router-link style="text-decoration: none; color: inherit;" :to="`/author/${author._id}`">
              {{ author.fullname }}
            </router-link>
          </div>
        </b-row>
        <b-row class="author-input m-auto">
          <b-button id="specificButton" size="lg" class="mb-3" variant="dark" @click="deleteAuthors">Delete authors</b-button>
          <p>{{deleteAuthorsMessage}}</p>
        </b-row>
      </b-col>
      <b-col class="pr">
        <b-row class="author-input mb-4 m-auto">
          <author-input class="mt-3 mb-3" @submitName="getAuthor" button-message="Retrieve Author"></author-input>
          <span v-if="author.fullname">
            <p>Bio: {{ author.bio }}</p>
          </span>
          <p v-else-if="clickedAuthor && author <= 0">Author not found</p>
        </b-row>
        <b-row class="author-input m-auto">
          <author-input class="mt-3 mb-3" @submitName="deleteAuthor" button-message="Delete Author"></author-input><br>
          <p>{{deleteAuthorMessage}}</p>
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
      fullname: '',
      page: '',
      name: '',
      getAuthorsMessage: '',
      deleteAuthorsMessage: '',
      deleteAuthorMessage: '',
      clickedAuthors: false,
      clickedAuthor: false
    }
  },
  // TODO: fix create author function
  methods: {
    async getAuthors() {
      try {
        const response = await Api.get('/authors/v1')
        console.log(response)
        this.authors = response.data.Authors
        this.getAuthorsMessage = 'Here are all authors:'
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
        this.clickedAuthor = true
      } catch (error) {
        console.log(error)
        this.author = ''
      }
    },
    async getAuthorsWithQuery(fullname, page) {
      try {
        let response = ''
        if (page.length === 0) {
          response = await Api.get(`/authors/v1?name=${fullname}`)
        } if (fullname.length === 0) {
          response = await Api.get(`/authors/v1?page=${fullname}`)
        } else {
          response = await Api.get(`/authors/v1?fullname=${fullname}&page=${page}`)
        }
        this.authors = response.data.Authors
        this.clickedAuthor = true
        console.log(response.data.Authors)
      } catch (error) {
        this.authors = []
        console.log(error)
      }
    },
    async deleteAuthor(name) {
      try {
        console.log(`${name}`)
        await Api.delete(`/authors/v1/name/${name}`)
        this.deleteAuthorMessage = 'Author deleted successfully'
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
