<template>
  <div>
    <div>
        <h1>Username</h1><br>
    </div>
    <div>
        <p>BookLists:</p>
        <b-row class="silver-background" v-for="bookList in bookLists" :key="bookList._id">
            <p>{{ bookList.name }}:</p>
            <p>{{ bookList.books }}</p>
        </b-row>
        <p>{{ message }}</p>
    </div>
  </div>
</template>

<script>
import { Api } from '@/Api'

export default {
  data() {
    return {
      user: '',
      bookLists: [],
      username: 'filipe1',
      message: '',
      books: []
    }
  },
  async mounted() {
    try {
      const response = await Api.get(`/users/v1/${this.username}/bookLists`)
      console.log(response)
      if (response.data[0].bookLists) {
        this.bookLists = response.data[0].bookLists
        this.books = response.data[0].bookLists.books
        this.message = 'should have worked'
      } else {
        this.bookLists = []
        this.message = 'No book lists found for this user'
      }
    } catch (error) {
      this.message = 'Error finding bookList'
    }
  }
}
</script>

  <style>
  .signup-container {
    max-width: 400px;
    margin: 0 auto;
    padding: 20px;
  }
  .silver-background {
  background-color: silver;
}
  </style>
