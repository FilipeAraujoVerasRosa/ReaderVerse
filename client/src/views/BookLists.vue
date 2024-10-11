<template>
    <div>
        <b-container fluid>
            <h1 class="display-5 fw bold">Our BookLists page</h1>
            <div class="buttons">
                <div class="row">
                    <div class="col">
                        <b-button class="btn_message" v-on:click="getAllBookLists(username)">Get BookLists</b-button>
                        Username: <input v-model="username"><br><br>
                        <p class="col-xl-12">Booklists for {{ username }}:</p>
                        <div v-for="bookList in bookLists" :key="bookList._id"><br>
                            <p>{{ bookList.name }}</p>
                        </div>
                    </div>
                    <div class="col">
                      <b-button class="btn_message" v-on:click="createBookList(username)">Create a bookList</b-button><br>
                      Username: <br><input v-model="username"><br>
                      Name: <br><input v-model="name"><br>
                      Books: <br><input v-model="books"><br>
                      <p class="col-xl-12">{{ postMessage }}</p>
                    </div>
                </div>
            </div>
        </b-container>
    </div>
</template>

<script>

import { Api } from '@/Api'

export default {
  name: 'bookLists',
  data() {
    return {
      bookLists: [],
      message: '',
      name: '',
      books: []
    }
  },
  methods: {
    async getAllBookLists(username) {
      try {
        console.log(`Fetching book lists for ${username}`)
        const response = await Api.get(`/users/v1/${username}/bookLists`)
        console.log(response)
        if (response.data.bookLists) {
          this.bookLists = response.data.bookLists
        } else {
          this.bookLists = []
          console.log('No book lists found for this user')
        }
      } catch (error) {
        this.bookLists = []
        console.log('Failed to get book lists', error)
      }
    },

    async createBookList(username) {
      try {
        const response = await Api.post(`/users/v1/${username}/bookLists`, {
          name: this.name,
          books: this.books
        })
        this.bookLists.push(response.data)
        this.message = 'BookList posted!'
      } catch (error) {
        console.log('Error creating the booklist', error)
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
