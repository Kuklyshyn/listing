<template>
  <header
    ref="header"
    :class="{ animated: decorationStatus }"
    :scroll="handleScroll"
    class="header main-header"
    style="background-image: url(/image/header/bg.png)">

    <div class="container narrow">
      <div class="decoration">
        <AwesomeDecoration
          v-for="(decoration, index) in decorations"
          :key="index"
          :decoration-status="decoration.status"
          :image="decoration.image"
          :alt="decoration.alt"
        />
      </div>
    </div>

    <div
      :class="{active:mobileMenuStatus }"
      class="mobile_menu_bl">
      <div class="container narrow">
        <ul
          id="menu-mobile-menu"
          class="mobile-menu">
          <li class="menu-item"><a href="https://my.sirv.com/#/signin">Login</a></li>
          <li class="menu-item"><a href="https://my.sirv.com/#/signup">Register</a></li>
        </ul>
      </div>
    </div>
    <div
      ref="panel"
      :class="{fixed: scrollDownStatus, hidden: scrollDownHiddenStatus}"
      class="panel-top">
      <div class="container narrow">
        <div class="panel">
          <a
            href="/"
            class="panel__logo">
            <img
              src="/image/logo.svg"
              alt="Logo">
            <div class="divider"/>
            <div class="logotitle">Experts</div>
          </a>
          <ul
            id="menu-auth"
            class="panel__sign">
            <li class="btn signin menu-item"><a href="https://my.sirv.com/#/signin/">Login</a></li>
            <li class="btn signup menu-item"><a href="https://my.sirv.com/#/signup">Register</a></li>
          </ul>
          <div class="panel__mobile">
            <a
              :class="{active:mobileMenuStatus }"
              href="#"
              class="btn-burger"
              @click.prevent="openMobileMenu">
              <span/>
              <span/>
              <span/>
            </a>
          </div>
        </div>
      </div>
    </div>
    <div class="container narrow">
      <div class="content">
        <h1>Hire the help you need</h1>
        <form
          role="search"
          autocomplete="off"
          class="search-form"
          @submit.prevent="search"
        >
          <input
            id="search_service"
            v-model="searchKeyword"
            type="text"
            placeholder="Search by name, service, or keyword..."
            autocomplete="off"
            aria-label="search input" >
          <div id="search_location">
            <select v-model="searchLocation">
              <option
                v-for="(location, key) in locations"
                :key="key"
              >{{ location }}</option>
            </select>
          </div>
          <input
            type="submit"
            value=""
            style="background-image: url(/image/header/search.png)"
            class="search-form__submit"
          >
        </form>
        <div
          v-if="topServices.length !== 0"
          class="popular">
          <ul class="tags">
            <li><span class="title">Popular Services: </span></li>
            <li
              v-for="(service, key) of topServices.slice(0,5)"
              :key="key"
            >
              <nuxt-link :to="`/experts?service=${service}`">{{ service }}</nuxt-link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </header>
</template>
<script>
import { decorations } from '@/config.js'
import AwesomeDecoration from '@/components/homepage/AwesomeDecoration';
export default {
  components: {
    AwesomeDecoration
  },
  props: {
    services: {
      type: Array,
      default: () => []
    },
    locations: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return{
      mobileMenuStatus: false,
      scrollDownStatus: false,
      decorationStatus: false,
      scrollDownHiddenStatus: false,
      searchLocation: '',
      searchKeyword: '',
      decorations: decorations
    }
  },
  computed: {
    topServices() {
      let top = []
      if (this.services.length !== 0) {
        top = [...this.services]
      }
      return top
    }
  },
  created () {
    if (process.browser) {
      window.addEventListener('scroll', this.handleScroll)
    }
  },
  destroyed () {
    if (process.browser) {
      window.removeEventListener('scroll', this.handleScroll)
    }
  },
  methods: {
    async search () {
      const location = this.searchLocation !== '' ? this.searchLocation : null
      const keyword = this.searchKeyword !== '' ? this.searchKeyword : null
      let query = {}

      if (location !== null) {
        query.location = location
      }
      if (keyword !== null) {
        query.keyword = keyword
      }

      if (keyword == null && location == null) {
        query = null
      }

      await this.$router.push({name: 'experts', query: query})
    },
    openMobileMenu() {
      return this.mobileMenuStatus = !this.mobileMenuStatus
    },
    handleScroll(event) {
      this.scrollDownStatus = window.scrollY > this.$refs.panel.clientHeight ? true : false
      this.decorationStatus = window.scrollY > this.$refs.panel.clientHeight ? true : false
      this.scrollDownHiddenStatus = window.scrollY > this.$refs.header.clientHeight - this.$refs.panel.clientHeight ? true : false
    }
  },
}
</script>

