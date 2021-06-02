<template>
  <main class="app">
    <Header />
    <Contact />
    <Footer />
  </main>
</template>
<script>
import Header from '@/components/HeaderLight';
import Contact from '@/components/contact/Contact';
import Footer from '@/components/Footer';
export default {
  name: 'Contact',
  components: {
    Header,
    Contact,
    Footer
  }
}
</script>
