<template>
  <div>
    <div class="profile-info mt-2">
      <b-row class="profileBar">
        <b-col cols="sm-2 d-flex justify-content-center align-self-center">
          <div class="profile-picture">
            <b-img id="icon" src="/images/user_icon_001.jpg" fluid></b-img>
          </div>
        </b-col>
        <b-col cols="sm-10 mt-2">
          <div class="bio">
            <h2 class="username">{{ user.name }}</h2>
            <p class="userBio">Bio: {{ user.bio }}</p>
          </div>
        </b-col>
      </b-row>
      <b-row class="mt-3">
        <b-col cols="sm-12" class="buttons d-flex justify-content-end">
          <b-button p-2 variant="dark" class="edit-button" @click="goToEditProfile">Edit Profile</b-button>
          <b-button p-2 variant="dark" class="logout-button ml-2" @click="logout">Log out</b-button>
        </b-col>
      </b-row>
    </div>

    <div v-if="user.username" class="booklists-section">
      <div class="d-flex justify-content-between align-items-center mt-2">
        <h3 class="booklist-title">BookLists:</h3>
        <b-button p-2 variant="dark" class="btn_message" @click="showCreateBooklistModal">Create Booklist</b-button>
      </div>

      <div class="booklist">
        <router-link  class="booklist-title" style="color: black;" :to="`/${this.username}/currentReadList`">
        Currently Reading
        </router-link>
        <div class="scrollable-booklist">
          <div class="book" v-for="book in user.currentReadList" :key="book._id">
            <router-link style="text-decoration: none; color: inherit;" :to="`/book/${book.isbn}`">
              {{ book.name }}
            </router-link>
          </div><br>
        </div>
      </div>

      <div class="booklist">
        <router-link  class="booklist-title" style="color: black;" :to="`/${this.username}/tbrList`">
        To Be Read
        </router-link>
        <div class="scrollable-booklist">
          <div class="book" v-for="book in user.tbrList" :key="book._id">
            <router-link style="text-decoration: none; color: inherit;" :to="`/book/${book.isbn}`">
              {{ book.name }}
            </router-link>
          </div><br>
        </div>
      </div>

      <div v-for="bookList in bookLists" :key="bookList._id" class="booklist">
        <div class="d-flex justify-content-between align-items-center">
          <router-link  class="booklist-title" style="color: black;" :to="`/${this.username}/booklist/${bookList._id}`">
          {{ bookList.name }}
          </router-link>
          <b-dropdown  id="dropdown-dots" right text="⋮" variant="link">
            <b-dropdown-item @click="deleteBookList(bookList._id)">Delete</b-dropdown-item>
          </b-dropdown>
        </div>

        <div class="scrollable-booklist">
          <div class="book" v-for="book in bookList.books" :key="book._id">
            <router-link style="text-decoration: none; color: inherit;" :to="`/book/${book.isbn}`">
              {{ book.name }}
            </router-link>
          </div><br>
        </div>
      </div>

      <b-modal v-model="isModalVisible" title="Create a new Booklist" @ok="createBookList">
        <b-form-group label="Booklist Name" label-for="booklist-name">
          <b-form-input id="booklist-name" v-model="newBooklistName" placeholder="Enter booklist name"></b-form-input>
        </b-form-group>
      </b-modal>

      <b-modal v-model="isDeleteErrorVisible" title="Error Deleting Booklist" @hide="clearErrorMessage" ok-only>
        <p class="my-2">{{ message }}</p>
      </b-modal>

      <b-modal v-model="isCreateErrorVisible" title="Error Creating Booklist" @hide="clearErrorMessage" ok-only>
        <p class="my-2">{{ message }}</p>
      </b-modal>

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
      isDeleteErrorVisible: false,
      isCreateErrorVisible: false,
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
        this.message = 'Failed to create the booklist. Please try again later.'
        this.isCreateErrorVisible = true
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
        this.message = 'Failed to delete the booklist. Please try again later.'
        this.isDeleteErrorVisible = true
      }
    },

    goToEditProfile() {
      this.$router.push(`/edit-profile/${this.username}`)
    },

    clearErrorMessage() {
      this.message = ''
    },

    logout() {
      localStorage.removeItem('authToken')
      localStorage.removeItem('currentUser')
      localStorage.removeItem('isAdmin')
      this.$emit('login')

      this.$router.push('/login')
    }
  }
}
</script>

<style>
@import '../global.css';
</style>
