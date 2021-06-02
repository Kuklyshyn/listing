<template>
  <section
    id="retouching-experts"
    class="section gray">
    <div class="container">
      <div class="section__content leftcontent">
        <div class="preview">
          <img
            :src="previewUrl"
            alt="Photography">
        </div>
        <div class="content_wr">
          <div class="content">
            <h2>Retouching Experts</h2>
            <p class="description">
              Indulge every customer with precise detail. Fast, full-screen images.
            </p>
            <div class="btns">
              <nuxt-link
                :to="{name: 'experts'}"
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
      previewUrl: "/image/photography/shoes.jpg"
    }
  }
}
</script>

