<template>
  <div class="searchcat__item">
    <div class="info">
      <div class="info__top">
        <div class="info__bltitle">
          <div class="info__image">
            <img
              :src="icon"
              :alt="title">
          </div>
          <div class="info__title">
            <div class="title">
              {{ title }}
            </div>
            <div class="location">
              <img
                src="/image/icon/location.png"
                alt="Location">
              {{ location }}
            </div>
          </div>
        </div>
        <div class="info__blrating">
          <div class="info__rating">
            <star-rating
              :star-size="15"
              :read-only="true"
              :show-rating="false"
              :rating="rating"
            />
          </div>
          <div class="info__review">
            {{ reviews }} reviews
          </div>
        </div>
      </div>
      <div class="info__content">
        {{ text }}
      </div>
    </div>
    <div
      v-if="!getMapState"
      class="preview">
      <img
        :src="preview + '?cw=260&crop.type=poi'"
        :alt="`${title} background image`">
    </div>
  </div>
</template>
<script>
import { mapGetters } from 'vuex'
import StarRating from 'vue-star-rating'
export default {
  components: {
    'star-rating': StarRating
  },
  props: {
    title: {
      type: String,
      default: ''
    },
    location: {
      type: String,
      default: ''
    },
    rating: {
      type: Number,
      default: 0
    },
    reviews: {
      type: Number,
      default: 0
    },
    icon: {
      type: String,
      default: ''
    },
    preview: {
      type: String,
      default: ''
    } ,
    text: {
      type: String,
      default: ''
    }
  },
  computed: {
    ...mapGetters(['getMapState']),
  }
}
</script>
