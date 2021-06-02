import Vue from 'vue'
import * as VueGoogleMaps from 'vue2-google-maps'

Vue.use(VueGoogleMaps, {
  load: {
    key: 'AIzaSyDvqrWf8LbjnFwMrdvTe5znFKETaOQJOMg',
    libraries: 'places', 
  }
})