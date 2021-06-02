<template>
  <main class="app">
    <Header
      :service="service"
      :location="location"
    />
    <TextContent
      :experts="expertsData"
      :service="service"
    />
    <Search
      :experts="expertsData"
      :keyword="keyword"
      :location="location"
      :service="service"
      @changeKeyword="changeKeyword"
      @searchAllFields="searchAllFields"
    />
    <Profile />
    <Footer />
    <nuxt-child />
  </main>
</template>
<script>
import Header from '@/components/HeaderSimple'
import TextContent from '@/components/TextContent'
import Search from '@/components/Search'
import Profile from '@/components/Profile'
import Footer from '@/components/Footer'
import { expertsUrl } from '@/utils.js'
export default {
  name: 'Experts',
  components: {
    Header,
    TextContent,
    Search,
    Profile,
    Footer
  },
  data() {
    return {
      expertsData: [],
      keyword: this.$route.query.keyword,
      location: this.$route.query.location,
      service: this.$route.query.service
    }
  },
  key: ({path}) => path,
  watchQuery: ['keyword', 'location', 'service'],
  beforeMount() {
    this.fetch()
  },
  methods: {
    async searchAllFields(val) {
      await this.$router.push({name: 'experts', query: val})
    },
    async changeKeyword(val) {
      await this.$router.push({name: 'experts', query: {
        keyword: val
      }})
    },
    async fetch() {
      const { data } = await this.$axios.get(expertsUrl)
      this.expertsData = JSON.parse(data)
    },
  },
  head () {
    const titleService = (this.service !== undefined) ? 'Top ' + this.service + ' Experts': 'Top Experts '
    const titleLocation = (this.location !== undefined) ? ' in ' + this.location: ' Near You'
  return {
    title: `${titleService} ${titleLocation}`,
    meta: [
        { hid: 'description', name: 'description', content: 'This studio is pretty dope' }
      ]
    }
  }
}
</script>
