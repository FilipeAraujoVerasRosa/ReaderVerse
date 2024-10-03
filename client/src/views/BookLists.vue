<template>
    <div>
        <b-container fluid>
            <h1 class="display-5 fw bold">Our BookLists page</h1>
            <div class="buttons">
                <div class="row">
                    <div class="col">
                        <b-button class="btn_message" v-on:click="getAllBookLists()">Get BookLists</b-button>
                        <p class="col-xl-12">All bookLists on the server:</p>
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
    async getAllBookLists() {
      try {
        console.log('Post bookLists first')
        const response = await Api.get('/users/v1/bookLists')
        console.log(response)
        this.bookLists = response.data.BookLists
      } catch (error) {
        this.bookLists = []
        console.log('Failed to get bookLists', error)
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
