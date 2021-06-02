<template>
  <section
    id="experts3d"
    class="section white">
    <div class="container">
      <div class="section__content rightcontent">
        <div class="content_wr">
          <div class="content">
            <h2>3D Modelling  Experts</h2>
            <p class="description">
              Almost like real-life, it’s the finest
              way to showcase your products.
            </p>
            <p class="info">Find best photographers in:</p>
            <ul class="info-link">
              <li
                v-for="(location, key) in locations.slice(0,4)"
                :key="key"
              ><nuxt-link :to="{ name: 'experts', params: { location: location } }">{{ location }}</nuxt-link></li>
            </ul>
            <div class="btns">
              <nuxt-link
                :to="{name: 'experts'}"
                class="more">Browse</nuxt-link>
            </div>
          </div>
        </div>
        <div class="preview">
          <img
            :src="previewUrl"
            alt="Locomotive">
        </div>
      </div>
    </div>
  </section>
</template>
<script>
export default {
  props: {
    locations: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      previewUrl: "/image/photography/locomotive.jpg"
    }
  }
}
</script>

