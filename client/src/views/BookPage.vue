<template>
    <div>
        <div class="book-container">
            <div class="book-details">
              <div class="booklist-title">{{ book.name }}</div>
              <div class="book-author">
                <span v-for="(author, index) in book.authors" :key="author._id">
                    <router-link style="text-decoration: none; color: inherit;" :to="`/author/${author._id}`">
                    {{ author.fullname }}
                    </router-link>
                    <span v-if="index < book.authors.length - 1">, </span>
                </span>
              </div>
              <div class="book-publication-date">{{ formatDate(book.publication_date) }}</div>
              <div class="book-genre">{{ getGenres(book.genre) }}</div>
            </div>
            <div class="book-synopsis-container">
              <div v-for="(paragraph, index) in book.synopsis" :key="index" class="book-synopsis-paragraph">
                {{ paragraph }}
              </div>
            </div>
          </div>

          <div v-if="userReview" class="user-review">
            <h3>Your Review</h3>
            <p><strong>Rating:</strong> {{ userReview.rating }}/5</p>
            <p>{{ userReview.reviewText }}</p>
            <p><small>Last Edited: {{ formatDate(userReview.updatedAt) }}</small></p>
            <button @click="editing = !editing">{{ editing ? 'Cancel' : 'Edit' }}</button>
            <div v-if="editing">
              <textarea v-model="newReviewText" placeholder="Write your review..." required></textarea>
              <select v-model="newReviewRating">
                <option disabled value="">Select Rating</option>
                <option v-for="n in 5" :key="n" :value="n">{{ n }}</option>
              </select>
              <button @click="editReview">Save Changes</button>
            </div>
          </div>

          <div v-else>
            <form @submit.prevent="addReview">
              <textarea v-model="newReviewText" placeholder="Write your review..." required></textarea>
              <select v-model="newReviewRating" required>
                <option disabled value="">Select Rating</option>
                <option v-for="n in 5" :key="n" :value="n">{{ n }}</option>
              </select>
              <button type="submit">Add Review</button>
            </form>
          </div>

          <div class="book-reviews">
            <h3>Reviews</h3>
            <div v-for="(review) in reviews" :key="review._id" class="review">
              <p><strong>{{ review.user.username }}</strong> : {{ review.rating }}/5</p>
              <p>{{ review.reviewText }}</p>
              <p><small>Last Edited: {{ formatDate(userReview.updatedAt) }}</small></p>

            </div>
          </div>

          <b-modal
            id="login-modal"
            ref="loginModal"
            title="Login Required"
            ok-title="Go to Login"
            @ok="redirectToLogin"
            hide-footer
          >
            <p class="my-2">You must be logged in to add a review. Please log in first.</p>
          </b-modal>
    </div>
</template>

<script>
import { Api } from '@/Api'

export default {
  data() {
    return {
      book: {},
      reviews: [],
      userReview: null,
      newReviewText: '',
      newReviewRating: '',
      editing: false,
      message: ''
    }
  },
  async mounted() {
    await this.fetchBookData()
    await this.fetchReviews()
  },

  methods: {
    async fetchBookData() {
      try {
        const response = await Api.get(`/books/v1/${this.$route.params.bookIsbn}`)
        this.book = response.data

        if (this.book > 0) {
          console.log(this.books)
          this.message = 'Book loaded successfully'
        } else {
          this.message = 'No book found'
        }
      } catch (error) {
        console.error(error)
        this.message = 'Error fetching book'
      }
      console.log(this.message)
    },

    async fetchReviews() {
      try {
        const response = await Api.get(`/reviews/v1/books/${this.$route.params.bookIsbn}`)
        const currentUser = localStorage.getItem('currentUser')
        this.reviews = response.data

        this.userReview = this.reviews.find(review => review.user.username === currentUser)
        this.reviews = this.reviews.filter(review => review.user.username !== currentUser)
      } catch (error) {
        console.error('Error fetching reviews:', error)
      }
    },

    async addReview() {
      const username = localStorage.getItem('currentUser')
      if (!username) {
        this.$refs.loginModal.show()
        return
      }

      try {
        const reviewData = {
          reviewText: this.newReviewText,
          rating: this.newReviewRating
        }
        await Api.post(`/reviews/v1/${username}/${this.$route.params.bookIsbn}`, reviewData)
        this.newReviewText = ''
        this.newReviewRating = ''
        await this.fetchReviews()
      } catch (error) {
        console.error('Error adding review:', error)
      }
    },

    async editReview() {
      const username = localStorage.getItem('currentUser')
      if (!username) {
        this.$refs.loginModal.show()
        return
      }

      try {
        const reviewData = {
          reviewText: this.newReviewText,
          rating: this.newReviewRating
        }
        await Api.patch(`/reviews/v1/${username}/${this.$route.params.bookIsbn}`, reviewData)
        console.log(reviewData)
        this.message = 'Review updated successfully'
        await this.fetchReviews()
      } catch (error) {
        console.error('Error updating review:', error)
      }
    },

    formatDate(date) {
      const formattedDate = new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
      return formattedDate
    },

    getGenres(genres) {
      if (Array.isArray(genres)) {
        return genres.join(', ')
      }
      return 'Unknown Genre'
    },

    redirectToLogin() {
      this.$router.push('/login')
    }
  }
}
</script>

<style>
@import '../global.css';
</style>
