<template>
    <div>
        <b-container fluid>
            <h1 class="display-5 fw bold">Our Authors page</h1>
            <div class="buttons">
                <div class="row">
                    <div class="col">
                        <b-button class="btn_message" v-on:click="getAllAuthors()">Get authors</b-button>
                        <p class="col-xl-12">All authors on the server:</p>
                        <div v-for="author in authors" :key="author._id"><br>
                            <p>{{ author.fullname }}</p>
                        </div>
                    </div>
                    <div class="col">
                    </div>
                </div>
            </div>
        </b-container>
    </div>
</template>

<script>

import { Api } from '@/Api'

export default {
  name: 'authors',
  data() {
    return {
      authors: [],
      message: '',
      fullname: '',
      birthdate: '',
      deathdate: '',
      bio: '',
      books: []
    }
  },
  methods: {
    async getAllAuthors() {
      try {
        console.log('Post authors first')
        const response = await Api.get('/authors/v1')
        console.log(response)
        this.authors = response.data.Authors
      } catch (error) {
        this.authors = []
        console.log('Failed to get authors', error)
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
