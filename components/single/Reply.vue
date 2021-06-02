<template>
  <div class="replylist__item">
    <div class="info">
      <div class="author">
        {{ author }}
      </div>
      <div class="date">
        {{ date }}
      </div>
    </div>
    <div class="text">
      {{ text }}
    </div>
  </div>
</template>
<script>
export default {
  props: {
    author: {
      type: String,
      default: ''
    },
    date: {
      type: String,
      default: ''
    },
    text: {
      type: String,
      default: ''
    }
  }
}
</script>

