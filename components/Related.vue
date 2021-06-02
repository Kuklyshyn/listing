<template>
  <section class="related">
    <div class="container narrow">
      <h2 class="related__title">You May Also Be Interested In</h2>
      <div class="related__list">

        <nuxt-link
          v-for="(post, key) in related"
          :to="{path: `/experts/${post.name}`}"
          :key="key"
          class="nuxtlink"
        >
          <div class="related__card">
            <div class="related__image">
              <img
                :src="post.preview + '?cw=260&crop.type=poi'"
                :alt="post.title">
            </div>
            <div class="related__content">
              <div class="company">{{ post.title }}</div>
              <div class="location"><img src="/image/icon/location.png"> {{ post.location }}</div>
              <div class="info">
                <client-only>
                  <star-rating
                    :increment="0.5"
                    :star-size="20"
                    :read-only="true"
                    :show-rating="false"
                    :rating="post.rating | toFloat"
                    class="related__stars"
                  />
                </client-only>
                <span class="related__reviews">
                  {{ post.review }} reviews
                </span>
              </div>
            </div>
          </div>
        </nuxt-link>
      </div>
    </div>
  </section>
</template>
<script>
import StarRating from 'vue-star-rating';
export default {
  components: {
    'star-rating': StarRating
  },
  filters: {
    toFloat(val) {
      return parseFloat(val)
    }
  },
  props: {
    related: {
      type: Array,
      default: () => []
    }
  },
}
</script>
