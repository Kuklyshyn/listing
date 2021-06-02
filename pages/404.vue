<template>
  <main class="app">
    <HeaderLight />
    <NotFound />
    <Footer />
  </main>
</template>
<script>
import HeaderLight from '@/components/HeaderLight';
import NotFound from '@/components/NotFound';
import Footer from '@/components/Footer';
export default {
  name: 'Page404',
  components: {
    HeaderLight,
    NotFound,
    Footer
  }
}
</script>
