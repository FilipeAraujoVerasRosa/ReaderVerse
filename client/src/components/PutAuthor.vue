<template>
    <div>
        <form class="mt-0 putAuthors">

            <label>Author's fullname:</label><br>
            <input type="text" required v-model="authorData.fullname"><br>

            <label>Birthdate: </label><br>
            <input type="text" required v-model="authorData.birthdate"><br>

            <label>Deathdate:</label><br>
            <input type="text" required v-model="authorData.deathdate"><br>

            <label>Bio:</label><br>
            <input type="text" required v-model="authorData.bio"><br>

            <label>Author's ID: </label><br>
            <input type="text" required v-model="authorData.id"
            placeholder="id"><br>

            <b-row class="mt-4">
              <b-col >
                <b-button size="lg" variant="dark" @click="updateAuthor">Update Author</b-button>
              </b-col>
            </b-row>
        </form><br>
        <p>{{ message }}</p>
    </div>
</template>

<script>
import { Api } from '@/Api'

export default {
  name: 'Put Author',
  data() {
    return {
      authors: [],
      author: '',
      authorData: {
        fullname: '',
        birthdate: '',
        deathdate: '',
        bio: '',
        books: [],
        id: ''
      },
      message: ''
    }
  },
  methods: {
    async updateAuthor() {
      try {
        console.log(this.authorData)
        await Api.put(`/authors/v1/${this.authorData.id}`, {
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
