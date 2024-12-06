<template>
  <form class="mt-0 default-container createAuthors">
    <b-form-group label="Full Name:" label-for="name"></b-form-group>
    <b-form-input class="mb-1"
      id="name"
      v-model="authorData.fullname"
      type="text"
      required>
    </b-form-input>

    <b-form-group label="Birth Date:" label-for="birthdate"></b-form-group>
    <b-form-input class="mb-1"
      id="birthdate"
      v-model="authorData.birthdate"
      type="text"
      placeholder="yyyy-mm-dd"
      required>
    </b-form-input>

    <b-form-group label="Death Date:" label-for="deathdate"></b-form-group>
    <b-form-input class="mb-1"
      id="deathdate"
      v-model="authorData.deathdate"
      type="text"
      placeholder="yyyy-mm-dd"
      required>
    </b-form-input>

    <b-form-group label="Bio:" label-for="bio"></b-form-group>
    <b-form-input class="mb-1"
      id="bio"
      v-model="authorData.bio"
      type="text"
      required>
    </b-form-input>

    <b-form-group label="Books:" label-for="books"></b-form-group>
    <b-form-input class="mb-1"
      id="books"
      v-model="authorData.booksInput"
      type="text"
      required>
    </b-form-input>

    <b-row class="mt-4">
      <b-col class="d-flex justify-content-center">
        <b-button size="lg" variant="dark" @click="createAuthor">Create author</b-button>
      </b-col>
      <b-col class="d-flex justify-content-center">
        <b-button size="lg" variant="dark" @click="updateAuthor">Update author</b-button>
      </b-col>
    </b-row>
    <p class="fw-bold mt-3 mb-0 d-flex justify-content-center">{{ message }}</p>
  </form>
</template>

<script>
import { Api } from '@/Api'

export default {
  name: 'Create Author',
  data() {
    return {
      authors: [],
      author: '',
      authorData: {
        fullname: '',
        birthdate: '',
        deathdate: '',
        bio: '',
        booksInput: '',
        books: []
      },
      message: ''
    }
  },
  methods: {
    async createAuthor() {
      try {
        this.authorData.books = this.authorData.booksInput.split(',').map(bookId => bookId.trim())

        console.log(this.authorData)
        const response = await Api.post('/authors/v1', {
          author: this.authorData,
          fullname: this.authorData.fullname,
          birthdate: this.authorData.birthdate,
          deathdate: this.authorData.deathdate,
          bio: this.authorData.bio,
          books: this.authorData.books
        })
        console.log(this.authorData)
        console.log(response)
        this.authors.push(response.data)
        this.message = 'Author created successfully!'
      } catch (error) {
        this.message = 'Error creating author'
        console.log(error)
      }
    },
    async updateAuthor() {
      try {
        this.authorData.books = this.authorData.booksInput.split(',').map(bookId => bookId.trim())

        console.log(this.authorData)
        await Api.patch(`/authors/v1/name/${this.authorData.fullname}`, {
          author: this.authorData,
          fullname: this.authorData.fullname,
          birthdate: this.authorData.birthdate,
          deathdate: this.authorData.deathdate,
          bio: this.authorData.bio
        })
        this.message = 'Author updated successfully!'
      } catch (error) {
        this.message = 'Error updating Author'
        console.log(error)
        console.log(error.message)
      }
    }
  }
}
</script>
