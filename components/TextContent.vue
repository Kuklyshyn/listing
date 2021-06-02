<template>
  <div class="flexme">
    <div
      v-if="text"
      class="text-content">
      {{ text }}
    </div>
  </div>
</template>
<script>
export default {
  props: {
    experts: {
      type: Array,
      default: () => []
    },
    service: {
      type: String,
      default: ''
    }
  },
  data() {
    return{
      text: ''
    }
  },
  created () {
    this.getTextContent()
  },
  methods: {
    async getTextContent () {
      const text = await this.$axios.$get(`https://api.storyblok.com/v1/cdn/stories/${this.service.replace(/\s+/g, '-')}?version=published&token=Hr93GjtmrypkBH4IdcvzOwtt`)
      this.text = text.story.content.body.replace(/#num#/g, this.experts.length)
    }
  },
}
</script>
<style scoped>
.flexme {
  display: flex!important;
  align-items: center;
  justify-content: center;
}
.text-content {
  max-width: 500px;
  text-align: center;
  margin-bottom:20px;
}
</style>
