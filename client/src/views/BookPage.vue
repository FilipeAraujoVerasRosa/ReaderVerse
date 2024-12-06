<template>
  <div>
    <b-row class="book-section mb-2">
      <b-col cols="sm-3" class="d-flex justify-content-center align-self-center mb-3">
        <img
          v-if="book.image"
          :src="book.image"
          alt="Book Cover"
          class="book-image"
          style="width: 100%; max-width: 200px;"
        />
        <div v-else class="book-image-placeholder" style="width: 100%; max-width: 200px; text-align: center; padding: 10px;">
          <p>Cover Image Unavailable</p>
        </div>
      </b-col>

      <b-col sm="9" class="booklist">
        <div class="book-details">
          <div class="booklist-title" style="color: black;">{{ book.name }}</div>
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
      </b-col>
    </b-row>

    <b-row class="book-section">
      <div v-if="userReview">
        <h2>Your Review</h2>
        <div class="review">
          <p> Rating: {{ userReview.rating }}/5
            <span>{{ '★'.repeat(userReview.rating) + '☆'.repeat(5 - userReview.rating) }}</span>
          </p>
          <p>{{ userReview.reviewText }}</p>
          <p><small>Last Edited: {{ formatDate(userReview.updatedAt) }}</small></p>
          <b-button variant="dark" size="md" class="mb-3" @click="editing = !editing">{{ editing ? 'Cancel' : 'Edit' }}</b-button>
          <div v-if="editing">
            <b-form-textarea v-model="newReviewText" placeholder="Write your review..." required></b-form-textarea>
            <b-form-select v-model="newReviewRating" class="mt-2 mb-2">
              <option disabled value="">Select Rating</option>
              <option value="1">★☆☆☆☆</option>
              <option value="2">★★☆☆☆</option>
              <option value="3">★★★☆☆</option>
              <option value="4">★★★★☆</option>
              <option value="5">★★★★★</option>
            </b-form-select>
            <b-button variant="dark" @click="editReview">Save Changes</b-button>
            </div>
        </div>
      </div>

      <div v-else>
        <b-form @submit.prevent="addReview">
        <b-form-textarea v-model="newReviewText" placeholder="Write your review..." required></b-form-textarea>
        <b-form-select v-model="newReviewRating" required class="mt-2 mb-2">
          <option disabled value="">Select Rating</option>
          <option value="1">★☆☆☆☆</option>
          <option value="2">★★☆☆☆</option>
          <option value="3">★★★☆☆</option>
          <option value="4">★★★★☆</option>
          <option value="5">★★★★★</option>
        </b-form-select>
        <b-button variant="dark" type="submit">Add Review</b-button>
        </b-form>
      </div>

      <div class="book-reviews mt-2">
        <h2>Reviews</h2>
        <div v-for="(review) in reviews" :key="review._id" class="review">
          <p>{{ review.user.username }} :
            <span v-if="review.rating == 1">★☆☆☆☆</span>
            <span v-else-if="review.rating == 2">★★☆☆☆</span>
            <span v-else-if="review.rating == 3">★★★☆☆</span>
            <span v-else-if="review.rating == 4">★★★★☆</span>
            <span v-else>★★★★★</span>
          </p>
          <p>{{ review.reviewText }}</p>
          <p><small>Last Edited: {{ formatDate(review.updatedAt) }}</small></p>
        </div>
      </div>

      <b-modal
        id="login-modal"
        ref="loginModal"
        title="Login Required"
        ok-title="Go to Login"
        @ok="redirectToLogin"
      >
        <p class="my-2">You must be logged in to add a review. Please log in first.</p>
      </b-modal>
    </b-row>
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
        console.log(this.book)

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
        console.log(response.data)
        const currentUser = localStorage.getItem('currentUser')
        this.reviews = response.data

        this.userReview = this.reviews.find(review => review.user.username === currentUser)

        if (this.userReview) {
          this.reviews = this.reviews.filter(review => review.user.username !== currentUser)
        }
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
        await Api.post(`/reviews/v1/users/${username}/books/${this.$route.params.bookIsbn}`, reviewData)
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
        this.editing = false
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
