<template>
  <div
    :class="{ animated: decorationStatus }"
    class="decoration__image">
    <img
      :src="image"
      :alt="alt"
    >
  </div>
</template>
<script>
export default {
  props: {
    decorationStatus: {
      type: Boolean,
      default: false
    },
    image: {
      type: String,
      default: ''
    },
    alt: {
      type: String,
      default: ''
    }
  }
}
</script>
