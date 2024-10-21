<template>
  <div>
    <div class="profile-info">
      <b-row class="w-100">
        <b-col cols="1">
          <div class="profile-picture">
            <b-img id="icon" src="/images/user_icon_001.jpg" fluid></b-img>
          </div>
        </b-col>
        <b-col cols="11">
          <div class="bio-container">
            <h2>{{ user.name }}</h2>
            <p>Bio: <br>{{ user.bio }}</p>
          </div>
        </b-col>
      </b-row>
      <b-row class="mt-3 align-items-center w-100">
        <b-col cols="1">
          <p id="usernameProfile">{{ user.username }}</p>
        </b-col>
        <b-col cols="11" class="d-flex justify-content-end">
          <b-button variant="dark" class="edit-button" @click="goToEditProfile">Edit Profile</b-button>
          <b-button variant="dark" class="logout-button ml-2" @click="logout">Log out</b-button>
        </b-col>
      </b-row>
    </div>
    <div class="booklists-section">
      <h3>BookLists:</h3>
      <div class="booklist">
        <div class="booklist-title">Currently Reading: </div>
        <div class="scrollable-booklist">
          <div class="book" v-for="book in user.currentReadList" :key="book._id">
            {{ book.name }}
          </div><br>
        </div>
      </div>

      <div class="booklist">
        <div class="booklist-title">To Be Read</div>
        <div class="scrollable-booklist">
          <div class="book" v-for="book in user.tbrList" :key="book._id">
            {{ book.name }}
          </div><br>
        </div>
      </div>

      <div v-for="bookList in bookLists" :key="bookList._id" class="booklist">
        <div class="booklist-title">{{ bookList.name }}</div>
        <div class="scrollable-booklist">
          <div class="book" v-for="book in bookList.books" :key="book._id">
            {{ book.name }}
          </div><br>
        </div>
      </div>
    </div>

  </div>
</template>

<script>
import { Api } from '@/Api'

export default {
  data() {
    return {
      username: localStorage.getItem('currentUser'),
      user: {},
      bookLists: [],
      message: ''
    }
  },
  async mounted() {
    await this.fetchUserDetails()
  },
  methods: {
    async fetchUserDetails() {
      try {
        const response = await Api.get(`/users/v1/${this.username}`)
        this.user = response.data.user

        const bookListsLink = response.data.links.href
        const bookListsResponse = await Api.get(bookListsLink)

        if (bookListsResponse.data.length > 0) {
          this.bookLists = bookListsResponse.data[0].bookLists
          console.log(this.bookLists)
          this.message = 'Booklists loaded successfully'
        } else {
          this.message = 'No booklists found for this user'
        }
      } catch (error) {
        console.error(error)
        this.message = 'Error fetching user details or booklists'
      }
      console.log(this.message)
    },
    goToEditProfile() {
      this.$router.push(`/edit-profile/${this.username}`)
    },
    logout() {
      localStorage.removeItem('authToken')
      localStorage.removeItem('currentUser')
      this.$router.push('/login')
    }
  }
}
</script>

<style>
@import '../global.css';
</style>
