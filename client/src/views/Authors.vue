<template>
  <b-container fluid id="authors" class="mt-4">
    <b-row>
      <b-col cols="5">
        <create-author></create-author>
      </b-col>
      <b-col cols="7">
        <b-row class="author-input m-auto">
          <b-row class="retrieve-author m-auto mb-3 mt-3">
            <b-col cols="3" class="m-auto">
              <b-button v-if="fullname.length == 0 && page.length == 0" size="lg" class="mb-3" variant="dark" @click="getAuthors">Retrieve all authors</b-button>
              <b-button v-else size="lg" class="mb-3" variant="dark" @click="getAuthorsWithQuery(fullname, page)">Retrieve Author</b-button>
            </b-col>
            <b-col>
              <b-form-input size="sm" placeholder="Search" v-model="fullname"></b-form-input>
              <b-form-input size="sm" placeholder="Page" v-model="page" class="mt-3"></b-form-input>
            </b-col>
          </b-row>
          <b-row class="author-info m-auto mt-3 mb-2">
            <p v-if="clickedAuthors && authors.length <= 0">No author in the system</p>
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
      fullname: '',
      page: '',
      name: '',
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
