<template>
  <div class="expertcard">
    <div class="expertcard__image">
      <img
        :src="`${image}`"
        :alt="title">
    </div>
    <div class="expertcard__content">
      <div class="expertcard__title">{{ title }}</div>
      <div class="expertcard__location">
        <img
          src="/image/icon/location.png"
          alt="Location">
        <span>{{ location }}</span>
      </div>
      <div class="expertcard__info">
<!--        <AwesomeVueStarRating :star="this.star" />-->
        <a
          href="#"
          class="expertcard__review">{{ review }} review</a>
      </div>
    </div>
  </div>
</template>
<script>
import AwesomeVueStarRating from 'awesome-vue-star-rating'
export default {
  target: 'node',
  components: {
    AwesomeVueStarRating
  },
  data() {
    return {
      star: 5,
    }
  },
  props: {
    title: {
      type: String,
      default: ''
    },
    image: {
      type: String,
      default: ''
    },
    location: {
      type: String,
      default: ''
    },
    ratings: {
      type: Number,
      required: true,
      default: 0,
    },
    review: {
      type: Number,
      required: true,
      default: 0
    }
  },
}
</script>
