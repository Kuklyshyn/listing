<template>
  <section
    id="photography-equipment"
    class="section gray">
    <div class="container">
      <div class="section__content leftcontent">
        <div class="preview">
          <img
            src="/image/photography/bg.jpg"
            alt="Photgraphy">
        </div>
        <div class="content_wr">
          <div class="content">
            <h2>Photography Equipment</h2>
            <p class="description">
              Indulge every customer with precise detail. Fast, full-screen images.
            </p>
            <div class="btns">
              <nuxt-link
                :to="{name :'experts'}"
                class="more">Browse</nuxt-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script>
export default {
  data() {
    return {
      sirvUrl: "https://demo.sirv.com/spins/fotocube/3D-Bike/3D-Bike.spin"
    }
  }
}
</script>

