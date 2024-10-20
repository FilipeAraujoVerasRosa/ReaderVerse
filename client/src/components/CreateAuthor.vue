<template>
    <div>
        <form class="mt-0 createAuthors">

            <label>Author's fullname:</label><br>
            <input type="text" required v-model="authorData.fullname"><br>

            <label>Birthdate: </label><br>
            <input type="text" required v-model="authorData.birthdate"><br>

            <label>Deathdate:</label><br>
            <input type="text" required v-model="authorData.deathdate"><br>

            <label>Bio:</label><br>
            <input type="text" required v-model="authorData.bio"><br>

            <label>Books: </label><br>
            <input type="text" required v-model="authorData.books"
            placeholder="Book isbn"><br><br>

            <b-row class="mt-4">
              <b-col>
                <b-button size="lg" variant="dark" @click="createAuthor">Create Author</b-button>
              </b-col>
            </b-row>
        </form><br>
        <p id="pAuthor">{{ message }}</p>
    </div>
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
        books: []
      },
      message: ''
    }
  },
  methods: {
    async createAuthor() {
      try {
        console.log(this.authorData)
        const response = await Api.post('/authors/v1', {
          author: this.authorData,
          fullname: this.authorData.fullname,
          birthdate: this.authorData.birthdate,
          deathdate: this.authorData.deathdate,
          bio: this.authorData.bio,
          books: this.authorData.books
        })
        this.authors.push(response.data)
        this.message = 'Author created successfully!'
      } catch (error) {
        this.message = 'Error creating author'
        console.log(error)
      }
    }
  }
}
</script>
