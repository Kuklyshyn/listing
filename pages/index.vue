<template>
  <main class="app">
    <Header
      :services="services"
      :locations="locations"
    />
    <Experts
      :locations="locations"
    />
    <TopRated
      :slides="experts"
    />
    <Photography />
    <Experts3D
      :locations="locations"
    />
    <Retouching />
    <Profile />
    <Footer />
  </main>
</template>
<script>
import Header from '@/components/Header'
import Experts from '@/components/homepage/SpinExperts'
import TopRated from '@/components/homepage/TopRated'
import Photography from '@/components/homepage/PhotographyEquipment'
import Experts3D from '@/components/homepage/3DExperts'
import Retouching from '@/components/homepage/RetouchingExperts'
import Profile from '@/components/Profile'
import Footer from '@/components/Footer'
import { expertsUrl } from '@/utils.js'
export default {
  name: 'HomePage',
  components: {
    Header,
    Experts,
    TopRated,
    Photography,
    Experts3D,
    Retouching,
    Profile,
    Footer
  },
  data() {
    return {
      expertsData: []
    }
  },
  computed: {
    experts () {
      return this.expertsData.length !== 0 ? this.expertsData : []
    },
    locations () {
      return this.expertsData.length !== 0 ? Array.from(new Set([...this.expertsData.map(element => {
        let lastPosition = element.location.lastIndexOf(',')
        const location = element.location.slice(++lastPosition, )
        return location.trim()
      })])) : []
    },
    services () {
      let services = []
      let tempServices = []
      if (this.expertsData.length !== 0) {
        tempServices = [...this.expertsData.map(elements => {
          return elements.services.map(element => {
            return element
            })
          })
        ]

        tempServices = tempServices.map(element => {
          return element.forEach(item => {
            services.find(el => el === item.name) === undefined ?
              services.push(item.name) :
              item.name
          })
        })
      }
      return services;
    },
  },
  beforeMount() {
    this.fetchExperts()
  },
  methods: {
    async fetchExperts() {
      const { data } = await this.$axios.get(expertsUrl)
      this.expertsData = JSON.parse(data)
    }
  },
  head () {
    return {
      title: 'Sirv Experts - Find the Top 360 Product Photographers Near You',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content: 'Finding top talent doesn\'t have to be hard. `' +
          'Sirv has years of experience with the top photographers, developers and 3D modelling experts.`' +
          ' We did the vetting for you.'
        }
      ]
    }
  }
}
</script>

