<template>
  <div class="singleslidercard">
    <div class="singleslidercard__image">
      <img
        :src="image"
        alt="Slider photo"
      >
    </div>
  </div>
</template>
<script>
export default {
  target: 'node',
  props: {
    image: {
      type: String,
      default: ''
    },
  },
}
</script>
