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
      <div class="d-flex justify-content-between align-items-center">
        <h3>BookLists:</h3>
        <b-button variant="dark" class="btn_message" @click="showCreateBooklistModal">Create Booklist</b-button>
      </div>

      <b-modal v-model="isModalVisible" title="Create a new Booklist" @ok="createBookList">
        <b-form-group label="Booklist Name" label-for="booklist-name">
          <b-form-input id="booklist-name" v-model="newBooklistName" placeholder="Enter booklist name"></b-form-input>
        </b-form-group>
      </b-modal>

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
        <div class="d-flex justify-content-between align-items-center">
          <div class="booklist-title">{{ bookList.name }}</div>

          <b-dropdown  id="dropdown-dots" right text="⋮" variant="link">
            <b-dropdown-item @click="deleteBookList(bookList._id)">Delete</b-dropdown-item>
          </b-dropdown>
        </div>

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
      newBooklistName: '',
      isModalVisible: false,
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
    async createBookList() {
      try {
        const response = await Api.post(`/users/v1/${this.username}/bookLists`, {
          name: this.newBooklistName
        })
        this.bookLists.push(response.data)
        this.newBooklistName = ''
        this.isModalVisible = false
      } catch (error) {
        console.error('Error creating the booklist', error)
      }
    },
    showCreateBooklistModal() {
      this.isModalVisible = true
    },
    async deleteBookList(bookListsId) {
      try {
        await Api.delete(`/users/v1/${this.username}/bookLists/${bookListsId}`)
        this.bookLists = this.bookLists.filter(bookList => bookList._id !== bookListsId)
        this.message = 'Booklist deleted successfully'
      } catch (error) {
        console.error('Error deleting the booklist', error)
        this.message = 'Error deleting the booklist'
      }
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
<<<<<<< HEAD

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

.dropdown-dots {
  font-size: 30px; /* Keep the size you want */
  cursor: pointer; /* Change cursor on hover */
  color: #000 !important; /* Set the dots color to black */
  margin-top: -15x; /* Move the dots upwards (adjust as needed) */
  text-decoration: none; /* Remove underline if any */
}

.booklist {
  background-color: #CBD2A4;
  padding: 10px;
  margin-bottom: 10px;
  border-radius: 8px;
  overflow: hidden;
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
.btn_message {
  margin-right: 10px;
  margin-bottom: 10px;
}
</style>
