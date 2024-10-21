<template>
  <div>
    <div class="profile-info">
      <div class="profile-picture">
        {{ user.username }} <!-- Placeholder for profile picture -->
      </div>
      <div class="bio-container">
        <h2>{{ user.name }}</h2>
        <p>Bio: <br>{{ user.bio }}</p>
        <p class="followers-count">Followers: {{ user.followers }}</p>
      </div>
      <b-button variant="dark" class="edit-button" @click="goToEditProfile">Edit Profile</b-button>
      <b-button variant="dark" class="logout-button" @click="logout">Logout</b-button>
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

.profile-info {
    border-radius: 8px;
    display: flex;
    align-items: center;
    padding: 20px;
    background-color: rgba(12, 11, 11, 0.731);
    position: relative;
    border-bottom: 5px solid #070703;
}

.profile-picture {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    background-color: #CBD2A4; /* Placeholder color */
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    color: black;
    font-weight: bold;
}

.bio-container {
    color: Black;
    flex-grow: 1;
    margin-left: 30px;
    text-align: center;
    font-size: 24px;
}

.followers-count {
    margin-top: 10px;
    font-size: 16px;
    color: black;
}

.booklists-section {
    border-radius: 8px;
    margin: 10px, 20px, 10px, 20px;
    background-color: rgba(12, 11, 11, 0.731);
    color: black;
    padding: 20px;
    text-align: left;
}

.booklist {
  background-color: #CBD2A4; /* Placeholder color */
  padding: 10px;
  margin-bottom: 10px;
  border-radius: 8px; /* Rounded corners for individual booklists */
  overflow: hidden; /* Ensure children don't overflow the rounded corners */
}

.scrollable-booklist {
    display: flex;
    overflow-x: auto;
    white-space: nowrap;
    padding: 10px;
}

.book {
    display: inline-block;
    margin-right: 20px;
    white-space: nowrap;
}

.scrollable-booklist::-webkit-scrollbar {
    height: 8px;
}

.scrollable-booklist::-webkit-scrollbar-thumb {
    background-color: #2c3e50;
    border-radius: 10px;
}

.booklist-title {
    font-weight: bold;
    font-size: 20px;
    margin-bottom: 10px;
}
.logout-button {
  position: absolute;
  bottom: 10px;
  right: 10px;
  padding: 10px 20px;
  background-color: #CBD2A4;
  border: none;
  border-radius: 5px;
  color: black;
  cursor: pointer;
}
.edit-button {
  position: absolute;
  bottom: 10px;
  right: 120px;
  padding: 10px 20px;
  background-color: #CBD2A4;
  border: none;
  border-radius: 5px;
  color: black;
  cursor: pointer;
}

</style>
