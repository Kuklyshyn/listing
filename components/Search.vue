<template>
  <section id="search">
    <div class="container narrow">
      <div class="searchcat">
        <div class="searchcat__filter">
          <form
            class="searchcat__form"
            @submit.prevent="submitSearch"
          >
            <div class="forminput keyword">
              <div class="search-icon">
                <img
                  src="/image/icon/search.svg"
                  alt="Search">
              </div>
              <label for="keyword">Search</label>
              <input
                id="keyword"
                v-model.lazy="filterKeyword"
                type="text"
                placeholder="Search by keyword"
                @change="submitSearch"
              >
            </div>
            <div class="forminput experts">
              <label for="experts">Experts</label>
              <select
                id="experts"
                v-model.lazy="filterService"
                @change="submitSearch">
                <option
                  v-for="(service, index) in services"
                  :key="index"
                  :value="service">{{ service }}</option>
              </select>
              <div class="icon">
                <img
                  src="/image/icon/caret-down.png"
                  alt="carret">
              </div>
            </div>
            <div class="forminput location">
              <label for="location">Location</label>
              <select
                id="location"
                v-model.lazy="filterLocation"
                @change="submitSearch">
                <option
                  v-for="(location, index) in locations"
                  :key="index"
                  :value="location">{{ location }}</option>
              </select>
              <div class="icon">
                <img
                  src="/image/icon/near.png"
                  alt="near">
              </div>
            </div>
            <div class="forminput">
              <label class="checkboxcontainer" >
                <input type="checkbox">
                <span
                  class="checkmark"
                  @focus="handleMap"
                  @click="handleMap"/>
              </label>
              <div class="text">Show on map</div>
            </div>
            <div class="formaction">
              <a
                href="#"
                class="reset"
                @click.prevent="submitSearch">
                Apply filters
              </a>
              <a
                href="#"
                class="reset"
                @click.prevent="resetSettings">
                <img
                  src="/image/icon/reset.svg"
                  alt="Reset">
                Reset filters
              </a>
            </div>
          </form>
        </div>
        <div class="searchcat__content">
          <div class="searchcat__items">
            <nuxt-link
              v-for="(card, key) in paginatedData"
              :to="{path: `/experts/${card.post_name}`}"
              :key="key"
              class="nuxtlink"
            >
              <client-only>
                <SearchCard
                  :key="card.id"
                  :title="card.post_title"
                  :location="card.location"
                  :rating="card.rating | toFloat"
                  :reviews="card.review"
                  :icon="card.logo"
                  :preview="card.preview"
                  :text="card.excerpt"
                />
              </client-only>
            </nuxt-link>
          </div>
          <ul
            v-if="pageCount > 1"
            class="searchcat__paginations">
            <li class="prev"><a
              :class="{'disabled':prevDisabledButton || pageNumber === 0}"
              href="/search"
              @click.prevent="prevPage">
              <img
                src="/image/arrows/arrowleft.png"
                alt="arrow"
            >Never</a></li>
            <li
              v-for="(item, index) in maxPage"
              :key="index"
              :class="{'active': pageNumber === index}"
              class="item"
            ><a
              href="#"
              @click.prevent="setPage(index)">{{ item }}</a></li>
            <li class="next"><a
              :class="{'disabled':nextDisabledButton || pageNumber === maxPage - 1}"
              href="#"
              @click.prevent="nextPage">Older<img src="/image/arrows/arrowright.png"></a></li>
          </ul>
        </div>
        <div
          v-if="getMapState"
          class="searchcat__map">
          <client-only>
            <gmap-map
              :center="center"
              :zoom="zoom"
              :options="mapStyles"
              map-type-id="terrain"
              style="width: 100%; height: 100%; background-color: #333;"
            >
              <gmap-marker
                v-for="(m, index) in markers"
                :key="index"
                :position="m.position"
                :title="m.title"
                :icon="m.icon"
                :clickable="true"
                :draggable="false"
                @click="markerHandler(m)"/>
            </gmap-map>
          </client-only>
        </div>
      </div>
    </div>
  </section>
</template>
<script>
import { mapGetters } from 'vuex'
import SearchCard from '@/components/cards/SearchCard'
import config from '@/config/googlemap.config.js'
import { jsUcFirst } from '../utils';
export default {
  components: {
    SearchCard
  },
  filters: {
    toFloat(val) {
      return parseFloat(val)
    }
  },
  props: {
    experts: {
      type: Array,
      default: () => []
    },
    service: {
      type: String,
      default: ''
    },
    location: {
      type: String,
      default: ''
    },
    keyword: {
      type: String,
      default: ''
    },
  },
  data(){
    return {
      filterKeyword: this.keyword.length !== 0 ? this.keyword : '',
      filterLocation: this.location.length !== 0 ? this.location : '',
      filterService: this.service.length !== 0 ? jsUcFirst(this.service) : '',
      mapStyles: {
        styles: config
      },
      center: { lat: 45.508, lng: -73.587 },
      zoom: 3,
      prevDisabledButton: false,
      nextDisabledButton: false,
      pageNumber: 0,
      size: 5
    }
  },
  computed: {
    ...mapGetters(['getMapState']),
    markers() {
      let markers = []
      markers = this.cards.map(element => {
        return {
          position: {lat: parseFloat(element.lat), lng: parseFloat(element.lng)},
          title: element.post_title,
          icon: {
            url: element.logo,
            size: {width: 40, height: 40, f: 'px', b: 'px',},
            scaledSize: {width: 40, height: 40, f: 'px', b: 'px',},
          }
        }
      })
      return markers
    },
    paginatedData(){
      const start = this.pageNumber * this.size,
            end = start + this.size
      return this.cards.length !== 0 && this.cards.slice(start, end)
    },
    maxPage() {
      return Math.ceil(this.cards.length / this.size)
    },
    pageCount(){
      let l = this.cards.length,
          s = this.size;
      return Math.ceil(l/s);
    },
    cards() {
      let cards = []
      let keyword = this.filterKeyword.length !== 0 ? this.filterKeyword.toLowerCase() : ''
      let service = this.filterService.length !== 0 &&
                    this.filterService !== 'Not services' ? this.filterService : ''
      let location = this.filterLocation !== 0 &&
                     this.filterLocation !== 'Not location' ? this.filterLocation : ''

      cards = this.experts

      if (keyword !== '') {
        cards = cards.filter(item =>
          item.post_title
            .toLowerCase()
            .indexOf(keyword) !== -1
          )
      }

      if (service !== '') {
        cards = cards.filter(item =>
          item.services.find(element =>
            element.name.toLowerCase() === service.toLowerCase()
          )
        )
        this.$emit('changeService', this.filterService)
      }

      if (location !== '') {
        cards = cards.filter(item =>
          item.location
            .toLowerCase()
            .indexOf(location.toLowerCase()) !== -1
        )
        this.$emit('changeLocation', this.filterLocation)
      }

      if(location !== '' && cards.length !== 0) {
        this.resetZoom()
        this.setPlace(cards[0])
      }
      return cards
    },
    services() {
      let data = ['Not services']
      let tmpData = []
      if(this.experts.length !== 0) {

        tmpData = [...this.experts.map(elements => {
          return elements.services.map(element => {
            return element
            })
          })
        ]

        tmpData = tmpData.map(element => {
          return element.forEach(item => {
            data.find(el => el === item.name) === undefined ?
              data.push(item.name) :
              item.name
          })
        })
      }
      return data;
    },
    locations() {
      let data = ['Not location']
      let tmpData = []
        if(this.experts.length !== 0) {
          tmpData = [...this.experts.map(element => {
            let lastPosition = element.location.lastIndexOf(',')
            let location = element.location.slice(++lastPosition, )
            return location.trim()
          })]
          tmpData.forEach(element => {
            data.find(el => el === element) === undefined ?
              data.push(element) :
              element
          })
        }
      return data
    }
  },
  watch: {
    service(val) {
      this.filterService = val
    },
    location(val) {
      this.filterLocation = val
    },
    keyword(val) {
      this.filterKeyword = val
    }
  },
  mounted() {
    this.geoLocate()
  },
  methods: {
    async submitSearch() {
      let query = {}

      if (this.filterKeyword !== '') {
        query.keyword = this.filterKeyword
      }

      if (this.filterLocation !== '' && this.filterLocation !== 'Not location') {
        query.location = this.filterLocation
      }

      if (this.filterService !== '' && this.filterService !== 'Not services') {
        query.service = this.filterService
      }

      console.log(query)

      await this.$emit('searchAllFields', query)
    },
    changeKeyword() {
      this.$emit('changeKeyword', this.filterKeyword)
    },
    resetZoom() {
      this.zoom = 3
    },
    setPlace(val) {
      this.center = {
        lat: parseFloat(val.lat),
        lng: parseFloat(val.lng)
      }
    },
    geoLocate() {
      navigator.geolocation.getCurrentPosition(position => {
        this.center = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        }
      })
    },
    markerHandler(val) {
      this.center = val.position
      this.zoom = 5
    },
    resetSettings() {
      this.filterKeyword  = ''
      this.filterLocation = ''
      this.filterService  = ''
      this.geoLocate()
      this.zoom = 3
      this.$emit('searchAllFields', {})
    },
    handleMap() {
      this.$store.dispatch('changeMapState', !this.getMapState)
    },
    setPage(page) {
      this.prevDisabledButton = false
      this.nextDisabledButton = false
      this.pageNumber = page
    },
    nextPage(){
      this.prevDisabledButton = false
      this.nextDisabledButton = false
      if (this.pageNumber === this.maxPage - 1) {
        this.nextDisabledButton = true
        return
      }
      this.pageNumber++;
    },
    prevPage(){
      this.prevDisabledButton = false
      this.nextDisabledButton = false
      if (this.pageNumber === 0) {
        this.prevDisabledButton = true
        return
      }
      this.pageNumber--;
    }
  },
}
</script>
