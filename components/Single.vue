<template>
  <section class="single">
    <div class="container narrow">
      <main class="single__content">
        <div class="single__info">
          <div class="single__titlebl">
            <div class="single__title">
              <div class="single__icon">
                <img
                  :src="logo"
                  :alt="title">
              </div>
              <div class="single__titlec">
                <h1>{{ title }}</h1>
                <div class="single__date">Sirv Expert since {{ date | filterDate }}</div>
              </div>
            </div>
            <div class="single__rating">
              <client-only>
                <StarRating
                  :increment="0.5"
                  :star-size="20"
                  :read-only="true"
                  :show-rating="false"
                  :rating="rating | toFloat"
                />
              </client-only>
              <a
                href="#"
                class="single__review">{{ review }} review</a>
            </div>
            <div class="single__location">
              <img
                src="/image/icon/location.png"
                alt="location pin"> <a
                  :href="`https://www.google.com/maps/search/${title} ${location}`"
                  class="location-link"
                  target="_blank"
                  rel="noopener noreferrer">{{ location }}</a>
            </div>
            <div class="single__website">
              <img
                src="/image/icon/link.png"
                alt="Link">
              <a
                :href="`${website}`"
                target="_blank">{{ website }}</a>
            </div>
          </div>
          <div class="single__contact">
            <div
              class="btn contact"
              @click="showContactModal">Contact Expert</div>
          </div>
        </div>
        <!--<div class="single__slider">
          <hooper
            :settings="hooperSettings"
          >
            <slide :key="index" v-for="(slide, index) in slides">
              <client-only>
                <singleslidercard
                  :image='slide.preview'
                ></singleslidercard>
              </client-only>
            </slide>
            <hooper-navigation slot="hooper-addons"></hooper-navigation>
          </hooper>
        </div>-->
        <client-only>
          <!-- lame haxx, need to remove them after Backend issues are resolved -->
          <div
            v-if="smv.length > 0"
            class="single__slider smv_slider">
            <div
              id="sirv-player"
              class="Sirv sirv-smv"
              data-options="image.lazy:true, image.resize: true  loop:true"
              v-html="sirvitems"
            />
          </div>
        </client-only>
        <section class="textwrap">
          <div
            class="textwrap__content"
            v-html="content"/>
          <aside class="textwrap__side">
            <h2>Hire me for...</h2>
            <ul class="category">
              <li
                v-for="(service, key) in services"
                :key="key"><a
                  href="#"
                  rel="noopener noreferrer">{{ service.name }}</a></li>
            </ul>
            <h2>Links</h2>
            <ul class="links">
              <li
                v-for="(social, key) in socials"
                :key="key"><a
                  :href="social.url"
                  rel="noopener noreferrer">{{ social.title }}</a></li>
            </ul>
            <a
              href="#"
              class="btn contact"
              @click.prevent="showContactModal">Contact expert</a>
          </aside>
        </section>
      </main>
      <section class="single__reviews">
        <div class="reviews">
          <div class="reviews__info">
            <div class="count">
              {{ comments.length }} Reviews
              <client-only>
                <StarRating
                  :increment="0.5"
                  :star-size="30"
                  :read-only="true"
                  :show-rating="false"
                  :rating="rating | toFloat"
                  class="count__stars"
                />
              </client-only>
            </div>
            <a
              href="#"
              class="addreview"
              @click.prevent="showFormReview">
              <img
                v-if="!formReviewStatus"
                src="/image/icon/review.png"
                alt="Review">
              {{ formReviewStatus ? 'Hide form' : 'Add a review' }}
            </a>
          </div>
          <transition name="showform">
            <div
              v-if="formReviewStatus"
              class="addreviewform">
              <form @submit.prevent="formSend">
                <div class="addreviewform__title">
                  Add a review
                </div>
                <div class="addreviewform__rating">
                  <div class="title">Overall rating</div>
                  <client-only>
                    <star-rating
                      :increment="0.5"
                      :star-size="24"
                      :show-rating="false"
                      :rating="0 | toFloat"
                      v-model="form.rating"
                    />
                  </client-only>
                </div>
                <div class="fields">
                  <div class="addreviewform__input half">
                    <label for="yourname">Name</label>
                    <input
                      id="yourname"
                      v-model="form.name"
                      type="text"
                      placeholder="Your name"
                      name="yourname">
                  </div>
                  <div class="addreviewform__input half">
                    <label for="youremail">Email</label>
                    <input
                      id="youremail"
                      v-model="form.email"
                      type="email"
                      placeholder="Your email"
                      name="youremail">
                  </div>
                  <div class="addreviewform__input">
                    <label for="review">Your review</label>
                    <textarea
                      id="review"
                      v-model="form.review"
                      name="review"
                      placeholder="Write a review"/>
                  </div>
                </div>
                <div
                  :class="{'info': form.info, 'error': form.error}"
                  class="msg">
                  {{ form.msg }}
                </div>
                <div class="btns">
                  <button
                    type="submit"
                    class="submit">Submit review</button>
                </div>
              </form>
            </div>
          </transition>
          <div
            v-if="comments.length > 0"
            class="reviews__list">
            <review
              v-for="(comment, key) in paginatedData"
              :key="key"
              :author="comment.author"
              :date="comment.date | filterDate"
              :rating="comment.rating | toFloat"
              :text="comment.content"
            />
          </div>
          <div
            v-if="pageCount > 1"
            class="reviews__paginations">
            <ul>
              <li
                v-for="(item, index) in pageCount"
                :key="index"
                :class="{'active': pageNumber === index}"
                class="item"
              ><a
                href="#"
                @click.prevent="setPage(index)">{{ item }}</a></li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  </section>
</template>
<script>
import StarRating from 'vue-star-rating'
import { Hooper, Slide, Navigation as HooperNavigation } from 'hooper'
import 'hooper/dist/hooper.css'
import SingleSliderCard from '@/components/cards/SingleSliderCard'
import Review from '@/components/single/Review'
import { mapState } from 'vuex'
export default {
  components: {
    StarRating,
    Hooper,
    Slide,
    HooperNavigation,
    SingleSliderCard,
    Review,
  },
  filters: {
    filterDate(val) {
      const monthNames = [
        'January', 'February', 'March', 'April', 'May',
        'June', 'July', 'August', 'September', 'October',
        'November', 'December'
      ]
      let d = new Date(val)
      let day = d.getDate()
      let month = monthNames[d.getMonth()]
      let year = d.getFullYear();
      return `${month} ${day}, ${year}`
    },
    toFloat(val) {
      return parseFloat(val)
    }
  },
  props: {
    id: {
      type: Number,
      default: 0
    },
    title: {
      type: String,
      default: ''
    },
    date: {
      type: String,
      default: ''
    },
    content: {
      type:  String,
      default: ''
    },
    status: {
      type: String,
      default: ''
    },
    name: {
      type: String,
      default: ''
    },
    rating: {
      type: Number,
      required: true,
      default: 0,
    },
    review: {
      type: Number,
      required: true,
      default: 0,
    },
    location: {
      type: String,
      default: ''
    },
    services: {
      type: Array,
      default: () => []
    },
    logo: {
      type: String,
      default: ''
    },
    cover: {
      type: String,
      default: ''
    },
    website: {
      type: String,
      default: ''
    },
    socials: {
      type: Array,
      default: () => []
    },
    smv: {
      type: Array,
      default: () => []
    },
    related: {
      type: Array,
      default: () => []
    },
    comments: {
      type: Array,
      default: () => []
    },
  },
  data() {
    return {
      form: {
        name: '',
        email: '',
        review: '',
        rating: 0,
        msg: '',
        info: false,
        error: false
      },
      contactModalStatus: false,
      sirvOptions: {
        thumbnails: {
          size: 120,
        },
      },
      sendButtonStatus: true,
      pageNumber: 0,
      size: 3,
      // slides: cards,
      // reviews: reviews,
      datastatus: false,
      formReviewStatus: false,
      hooperSettings: {
        infiniteScroll: true,
        height:"220",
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
            itemsToShow: 4,
            centerMode: true
          },
          1200: {
            itemsToShow: 3,
            centerMode: true
          }
        }
      }
    }
  },
  computed: {
    ...mapState(['formStatusSuccess','getCurrentSMV']),
    sirvitems() {
      let smvdata = ''
      this.smv.map(element => {
        if (element.type === 'spin' && element.link.length > 0) {
          smvdata += `
            <div data-src="${element.link}"></div>
          `
        }
        if (element.type === 'video' && element.link.length > 0) {
          smvdata += `
            <div data-src="${element.link}"></div>
          `
        }
        if (element.type === 'image' && element.link.length > 0 ) {
          smvdata += `
            <div data-src="${element.link}" data-type="zoom"></div>
          `
        }
      })
      return smvdata
    },
    paginatedData(){
      const start = this.pageNumber * this.size,
            end = start + this.size
      return this.comments.slice(start, end)
    },
    pageCount(){
      let l = this.comments.length,
          s = this.size;
      return Math.ceil(l/s);
    },
  },
  watch: {
    formStatusSuccess(val) {
      if (val === true) {
        this.form.msg = 'Form success send'
        this.form.error = false
        this.form.info = true

        this.form.name = ''
        this.form.email = ''
        this.form.review = ''
        this.form.rating = 0

        setTimeout(() => {
          this.form.msg = ''
          this.form.error = false
          this.form.info = false
          this.$store.dispatch('resetFormStatus')
        }, 1500)

        setTimeout(() => {
          this.formReviewStatus = false
          this.sendButtonStatus = true
          this.reload()
        }, 2000)
      }
    },
  },
  methods: {
    showContactModal() {
      this.$emit('showContactModal', !this.contactModalStatus)
      return this.contactModalStatus =! this.contactModalStatus
    },
    setPage (page) {
      this.pageNumber = page
    },
    showFormReview() {
      return this.formReviewStatus =! this.formReviewStatus
    },
    formSend() {
      if(this.sendButtonStatus === false) {
        return
      }
      this.form.msg = ""
      this.form.error = false
      this.form.info = false
      if(this.form.name.length < 3) {
        this.form.msg = 'Your name must be more 3 character'
        this.form.error = true
        return
      }
      if(this.form.email.indexOf('@') === -1) {
        this.form.msg = 'Enter valid email'
        this.form.error = true
        return
      }
      if(this.form.rating === 0) {
        this.form.msg = 'Rating must be not 0'
        this.form.error = true
        return
      }
      if(this.form.review === "") {
        this.form.msg = 'Please write anymore'
        this.form.error = true
        return
      }

      console.log({
        'name'       : this.form.name,
        'email'      : this.form.email,
        'rating'     : this.form.rating,
        'review'     : this.form.review,
        'parentPost' : this.id,
        'date'       : new Date()
      })

      this.$store.dispatch('formReviewSend', {
        'name'       : this.form.name,
        'email'      : this.form.email,
        'rating'     : this.form.rating,
        'review'     : this.form.review,
        'parentPost' : this.id,
        'date'       : new Date()
      })
      this.sendButtonStatus = false
    },
    reload() {
      this.$emit('reload')
    }
  },
  head () {
  return {
    title: this.title,
    meta: [
      // hid is used as unique identifier. Do not use `vmid` for it as it will not work
      { hid: 'description', name: 'description', content: 'This studio is pretty dope' }
    ]
    }
  }

}
</script>
