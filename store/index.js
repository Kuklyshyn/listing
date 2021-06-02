import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

export const state = () => ({
  mapStatus: false,
  formStatusSuccess: false,
  mailStatusSuccess: false,
  keyword: '',
  location: '',
  service: ''
})

export const mutations = {
  CHANGE_MAP_STATE(state, payload) {
    state.mapStatus = payload
  },
  CHANGE_FILTER_FIELD(state, payload) {
    state.keyword = payload.keyword
    state.location = payload.location
    state.service = payload.service
  },
  FORM_STATUS_SUCCESS(state, payload) {
    state.formStatusSuccess = payload
  },
  RESET_FORM_STATUS(state, payload) {
    state.formStatusSuccess = payload
  },
  MAIL_STATUS_SUCCESS(state, payload) {
    state.mailStatusSuccess = payload
  },
  RESET_MAIL_STATUS(state, payload) {
    state.mailStatusSuccess = payload
  }
}

export const actions = {
  changeMapState ({ commit }, mapStatus) {
    commit('CHANGE_MAP_STATE', mapStatus)
  },
  changeFilterField ({ commit }, data) {
    commit('CHANGE_FILTER_FIELD', data)
  },
  async formReviewSend ({ commit }, data) {
    let query = {
      author: data.name,
      email: data.email,
      rating: data.rating,
      review: data.review,
      post_parent: data.parentPost,
      date: data.date
    }
    try {
      const result = await this.$axios.$post(
        'https://experts.sirv.com/backend/wp-json/api/v2/addreview',
        JSON.stringify(query),
      )
      console.log(result)
      if (result !== 'false') {
        commit('FORM_STATUS_SUCCESS', true)
      }

    } catch (e) {
      console.log(e)
    }

  },
  async sendMail({ commit }, data) {

    let services = data.services.toString(', ')
    let query = {
      'username'    : data.username,
      'email'       : data.email,
      'services'    : services,
      'website'     : data.website,
      'phone'       : data.phone,
      'description' : data.description
    }
    const result = await this.$axios.$post(
      'https://experts.sirv.com/backend/wp-json/api/v2/sendmail',
      JSON.stringify(query),
    )
    if (result === '202') {
      commit('MAIL_STATUS_SUCCESS', true)
    } else {
      commit('MAIL_STATUS_SUCCESS', null)
    }
  },
  resetFormStatus({ commit }) {
    commit('RESET_FORM_STATUS', false)
  },
  resetMailStatus({ commit }) {
    commit('RESET_MAIL_STATUS', false)
  },
}

export const getters = {
  getMapState: (state) => state.mapStatus,
  formStatusSuccess: (state) => state.formStatusSuccess,
  mailStatusSuccess: (state) => state.mailStatusSuccess,
}

export default {
  state,
  getters,
  actions,
  mutations
}
