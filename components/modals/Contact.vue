<template>
  <div class="modalsContainer">
    <a
      href="#"
      class="close"
      @click.prevent="closeModals">
      <img
        src="/image/icon/times.svg"
        alt="Close">
    </a>
    <contact
      @close="closeModals"
    />
  </div>
</template>
<script>
import Contact from '@/components/contact/Contact'
export default {
  name: 'ModalsContact',
  components: {
    Contact
  },
  mounted() {
    if (process.client) {
      window.scrollTo(0,0);
    }
  },
  methods: {
    closeModals() {
      this.$emit('showContactModal', false)
    }
  },
}
</script>
<style lang="scss" scoped>
.modalsContainer{
  margin: 0;
  width: 100vw;
  min-height: 100%;
  background-color: #F5F6F9;
  overflow-y: scroll;
  display: flex;
  padding: 40px 0;
  justify-content: center;
  align-items: center;
  position: absolute;
  z-index: 999;
  top: 0;
  left: 0;
  right: 0;
}
.close{
  width: 20px;
  height: 20px;
  position: absolute;
  top: 20px;
  right: 20px;
}
</style>
