<template>
  <header
    ref="header"
    :style="`background-image: url(${cover})`"
    :class="{animated: decorationStatus}"
    :scroll="handleScroll"
    class="header single-header"
  >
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
  </header>
</template>
<script>
export default {
  props: {
    cover: {
      type: String,
      default: ''
    }
  },
  data() {
    return{
      mobileMenuStatus: false,
      scrollDownStatus: false,
      scrollDownHiddenStatus: false,
      decorationStatus: false,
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

