<template>
  <div>
    <form class="mt-0 books">
    <b-form-group label="Book Name:" label-for="name"></b-form-group>
    <b-form-input
      id="name"
      v-model="bookData.name"
      type="text"
      required>
    </b-form-input>

    <b-form-group label="Author:" label-for="author"></b-form-group>
    <b-form-input
      id="author"
      v-model="bookData.author"
      type="text"
      required>
    </b-form-input>

    <b-form-group label="Book ISBN:" label-for="isbn"></b-form-group>
    <b-form-input
      id="isbn"
      v-model="bookData.isbn"
      type="text"
      required>
    </b-form-input>

    <b-form-group label="Genre:" label-for="genre"></b-form-group>
    <b-form-input
      id="genre"
      v-model="bookData.genre"
      type="text"
      required>
    </b-form-input>

    <b-form-group label="Publication date:" label-for="date"></b-form-group>
    <b-form-input
      id="date"
      v-model="bookData.publication_date"
      type="text"
      required
      placeholder="yyyy-mm-dd">
    </b-form-input>

    <b-form-group label="Synopisis:" label-for="synopsis"></b-form-group>
    <b-form-input
      id="synopsis"
      v-model="bookData.synopsis"
      type="text">
    </b-form-input>
    <b-row class="mt-3">
      <b-col>
        <b-button variant="primary" @click="createBook">Create Book</b-button>
      </b-col>
      <b-col>
        <b-button variant="primary" @click="updateBook">Update Book</b-button>
      </b-col>
    </b-row>
    </form>
    <p>{{ message }}</p>
  </div>
</template>

<script>
import { Api } from '@/Api'

export default {
  name: 'CreateBook',
  props: ['buttonMessage'],
  data() {
    return {
      books: [],
      bookData: {
        name: '',
        author: '',
        isbn: '',
        genre: '',
        publication_date: '',
        synopsis: ''
      },
      message: ''
    }
  },
  methods: {
    async createBook() {
      try {
        console.log(this.bookData)
        const response = await Api.post('/books/v1', {
          name: this.bookData.name,
          author: this.bookData.author,
          isbn: this.bookData.isbn,
          genre: this.bookData.genre,
          publication_date: this.bookData.publication_date,
          synopsis: this.bookData.synopsis
        })
        this.books.push(response.data)
        this.message = 'Book created successfully!'
      } catch (error) {
        console.log(error.message)
        this.message = 'Error creating book'
      }
    },
    async updateBook() {
      try {
        console.log(this.bookData)
        console.log(this.bookData.isbn)
        await Api.put(`/books/v1/${this.bookData.isbn}`, {
          name: this.bookData.name,
          author: this.bookData.author,
          isbn: this.bookData.isbn,
          genre: this.bookData.genre,
          publication_date: this.bookData.publication_date,
          synopsis: this.bookData.synopsis
        })
        this.message = 'Book updated successfully!'
      } catch (error) {
        this.message = 'Error updating book'
        console.log(error.message)
      }
    }
  }
}
</script>
