<template>
  <div class="home-container">
    <b-row>
      <b-col md class="home-description">
        <h1 class="homeTitle">ReaderVerse - Bringing worlds together</h1>
        <p class="appDescription">
          Welcome to ReaderVerse - your gateway to the world of books, where stories connect us all.
          In ReaderVerse, you'll find a universe of books waiting to be discovered, reviewed, and shared.
          Whether you're diving into a new genre or curating your personal reading list, ReaderVerse lets
          you explore endless literary worlds alongside like-minded readers. Share your thoughts, discover
          hidden gems across all genres, and be part of a community that thrives on the joy of reading.
          Here, every reader finds their next favorite story, and there's always something new to uncover.
        </p>
      </b-col>
      <b-col md class="image-container">
        <b-img fluid id="img" src="/images/eugenio-mazzone-6ywyo2qtaZ8-unsplash.jpg" alt="A centered door surrounded by books"></b-img>
      </b-col>
    </b-row>
  </div>
</template>

<script>

export default {
  name: 'home'
}
</script>

<style scoped>
@import '../global.css';
</style>
