<template>
  <div class="reviews__item">
    <div class="title">
      <div class="author">{{ author }}</div>
      <div class="info">
        <div class="date">{{ date }}</div>
        <div class="rating">
          <client-only>
            <star-rating
              :increment="0.5"
              :star-size="16"
              :read-only="true"
              :show-rating="false"
              :rating="parseFloat(rating)"
            />
          </client-only>
        </div>
      </div>
    </div>
    <div class="text">
      {{ text }}
    </div>
    <!--<div class="action">-->
    <!--Reply-->
    <!--<a href="#" class="reply">
        <img src="/image/icon/review.png" alt="Reply">
        Reply
      </a>-->
    <!--<a href="#" class="showreplys" @click.prevent='showReply' v-if="replys.length > 0 && replyStatus !== true">Show all replys</a>-->
    <!--</div>-->
    <!--<div class="replylist" v-if="replyStatus">
      <reply
        v-for='(item, key) in replys'
        :key='key'
        :author='item.author'
        :date='item.date'
        :text='item.text'
      />
    </div>-->
  </div>
</template>
<script>
import Reply from '@/components/single/Reply'
import StarRating from 'vue-star-rating'
export default {
  components: {
    'star-rating': StarRating,
    Reply
  },
  props: {
    date: {
      type: String,
      default: ''
    },
    author: {
      type: String,
      default: ''
    },
    rating: {
      type: Number,
      default: 0,
    },
    text: {
      type: String,
      default: ''
    },
  },
  data() {
    return {
      replyStatus: false,
    }
  },
  methods: {
    showReply() {
      this.replyStatus = true
    }
  }
}
</script>
