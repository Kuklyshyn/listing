<template>
  <section class="toprated">
    <div class="container">
      <h2 class="toprated__title">Top rated 360 product photographers</h2>
      <div class="toprated__slider">
        <hooper
          :settings="hooperSettings"
        >
          <slide
            v-for="slide in slides.slice(0, 8).sort((a,b) => a.rating > b.rating)"
            :key="slide.id">
            <client-only>
              <nuxt-link
                :to="{path: `/experts/${slide.post_name}`, params: { id: slide.id }}"
                class="nuxtlink">
                <ExpertCard
                  :title="slide.post_title"
                  :image="`${slide.preview}?cw=260&crop.type=poi`"
                  :location="slide.location"
                  :ratings="slide.rating | toFloat"
                  :review="slide.review"
                />
              </nuxt-link>
            </client-only>
          </slide>
          <hooper-navigation slot="hooper-addons"/>
        </hooper>
      </div>
      <div class="toprated__link">
        <nuxt-link
          :to="{name: 'experts'}"
          class="more" >Browse all experts</nuxt-link>
        <img
          src="/image/arrows/union.png"
          alt="Union">
      </div>
    </div>
  </section>
</template>
<script>
import { Hooper, Slide, Navigation as HooperNavigation } from 'hooper'
import 'hooper/dist/hooper.css'
import ExpertCard from '@/components/cards/ExpertCard'
export default {
  components: {
    Hooper,
    Slide,
    HooperNavigation,
    ExpertCard
  },
  filters: {
    toFloat(val) {
      return parseFloat(val)
    }
  },
  props: {
    slides: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      hooperSettings: {
        infiniteScroll: true,
        height:"370",
        wheelControl: false,
        trimWhiteSpace: true,
        breakpoints: {
          320: {
            itemsToShow: 1,
            centerMode: true,
            trimWhiteSpace: true,
          },
          480: {
            itemsToShow: 2,
            centerMode: true,
            trimWhiteSpace: true,
          },
          768: {
            itemsToShow: 2,
            centerMode: true,
            trimWhiteSpace: true,
          },
          992: {
            itemsToShow: 3,
            centerMode: true
          },
          1200: {
            itemsToShow: 4,
          }
        }
      }
    }
  }
}
</script>
