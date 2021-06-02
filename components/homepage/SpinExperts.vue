<template>
  <section
    id="spin-experts"
    class="section gray">
    <div class="container">
      <div class="section__content rightcontent">
        <div class="content_wr">
          <div class="content">
            <h2>360 Photography Experts</h2>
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
                :to="{ name: 'experts', params: {service: '360 product photography'} }"
                class="more">Browse</nuxt-link>
                <!-- <nuxt-link class="more" :to="{ name: 'experts'}">Browse</nuxt-link> -->
            </div>
          </div>
        </div>
        <div class="preview">
          <div
            :data-src="sirvUrl"
            class="Sirv"
            style="width: 100%; height: 100%;"/>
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
      sirvUrl: "https://demo.sirv.com/spins/fotocube/3D-Bike/3D-Bike.spin"
    }
  }
}
</script>

