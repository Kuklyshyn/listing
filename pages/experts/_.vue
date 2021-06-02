<template>
  <main class="app">
    <HeaderSingle
      v-if="!showContactModalStatus"
      :cover="cover"
    />
    <Single
      v-if="!showContactModalStatus"
      :id="id"
      :title="title"
      :logo="logo"
      :date="date"
      :content="content"
      :rating="rating | toFloat"
      :review="review"
      :location="location"
      :services="services"
      :website="website"
      :socials="socials"
      :smv="smv"
      :comments="comments"
      @reload="reload"
      @showContactModal="showContactModal"
    />
    <Related
      v-if="!showContactModalStatus"
      :related="related"
    />
    <Profile
      v-if="!showContactModalStatus"
    />
    <Footer
      v-if="!showContactModalStatus"
    />
    <transition name="fade">
      <ContactModal
        v-if="showContactModalStatus"
        @showContactModal="showContactModal"
      />
    </transition>
  </main>
</template>
<script>
import HeaderSingle from '@/components/HeaderSingle'
import Single from '@/components/Single'
import Related from '@/components/Related'
import Profile from '@/components/Profile'
import Footer from '@/components/Footer'
import ContactModal from '@/components/modals/Contact'
export default {
  asyncData (context) {
    const route = context.route && context.route.path.replace('/experts/', '')
    return context.$axios.$get(`https://experts.sirv.com/backend/wp-json/api/v2/expert/${route}`)
      .then((rawData) => {
        const jsonData = JSON.parse(rawData)
        return {
          id: jsonData.id,
          date : jsonData.date,
          content : jsonData.content,
          title: jsonData.title,
          status: jsonData.status,
          name: jsonData.name,
          rating: jsonData.rating,
          review: jsonData.review,
          location: jsonData.location,
          services: jsonData.services,
          logo: jsonData.logo,
          cover: jsonData.cover,
          website: jsonData.website,
          socials: jsonData.socials,
          smv: jsonData.smv,
          related: jsonData.related,
          comments: jsonData.comments,
          showContactModalStatus: false
        }
      })
      .catch(e => console.log(e))
  },
  components: {
    HeaderSingle,
    Single,
    Related,
    Profile,
    Footer,
    ContactModal
  },
  filters: {
    toFloat(val) {
      return parseFloat(val)
    }
  },
  methods: {
    showContactModal() {
      return this.showContactModalStatus =! this.showContactModalStatus
    },
    reload() {
      const route = this.$route.path.replace('/experts/', '')
      this.$axios.$get(`https://experts.sirv.com/backend/wp-json/api/v2/expert/${route}`)
      .then((rawData) => {
        const jsonData = JSON.parse(rawData)
        this.comments = jsonData.comments
      })
      .catch(e => console.log(e))
    }
  }
}
</script>
<style lang="scss" scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity .5s;
}
.fade-enter, .fade-leave-to {
  opacity: 0;
}
</style>
