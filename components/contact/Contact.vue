<template>
  <section class="contacts">
    <div class="container narrow">
      <div class="contacts__title">
        <h1>Contact OGI Systems</h1>
        <p>Please fill out this form so we can notify Arctic Grey, Ltd..</p>
        <p>You will not pay for any services until reaching an agreement with them.</p>
      </div>
      <div class="contactsform">
        <form @submit.prevent="sendMail">
          <div class="contactsform__input">
            <label for="yourname">Name*</label>
            <input
              id="yourname"
              v-model="username"
              type="text"
              name="yourname"
              placeholder="Full Name">
          </div>
          <div class="contactsform__input">
            <label for="youremail">Email*</label>
            <input
              id="youremail"
              v-model="email"
              type="email"
              name="youremail"
              placeholder="Email">
          </div>
          <div class="contactsform__input">
            <label for="website">Company website <span>(Optional)</span></label>
            <input
              id="website"
              v-model="website"
              type="text"
              name="website"
              placeholder="Company website">
          </div>
          <div class="contactsform__input">
            <label for="phone">Phone number <span>(Optional)</span></label>
            <input
              id="phone"
              v-model="phone"
              type="text"
              name="phone"
              placeholder="Phone number">
          </div>
          <div class="contactsform__checkbox">
            <div class="title">
              What do you need help with? *
            </div>
            <div
              v-for="(service, index) in getServices"
              :key="index"
              class="contactsform__checkboxitem"
            >
              <label class="checkboxcontainer">
                <input
                  v-model="services"
                  :value="service"
                  type="checkbox">
                <span class="checkmark"/>
              </label>
              <div class="text">{{ service }}</div>
            </div>
          </div>
          <div class="contactsform__input">
            <label for="subscribe">Please describe your project*</label>
            <textarea
              id="subscribe"
              v-model="description"
              name="subscribe"/>
          </div>
          <div
            :class="{'info': info, 'error': error}"
            class="msg">
            {{ msg }}
          </div>
          <div class="contactsform__btns">
            <button class="submit">Sent message</button>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>
<script>
import { mapGetters } from 'vuex'
import { fullExpertsUrl } from '@/utils'
export default {
  data() {
    return {
      username: '',
      email: '',
      website: '',
      phone: '',
      services: [],
      description: '',
      msg: '',
      info: false,
      error: false,
      sendButtonStatus: true,
      expertsData: []
    }
  },
  computed: {
    ...mapGetters(['mailStatusSuccess']),
    getServices() {
      let services = []
      let tmpData = []
      if(this.expertsData.length !== 0) {
        tmpData = [...this.expertsData.map(elements => {
          return elements.services.map(element => {
            if (services.find(el => el === element.name) === undefined) {
              services.push(element.name)
            }
            return element
            })
        })]
      }
      return services
    }
  },
  watch: {
    mailStatusSuccess(val) {
       if (val === true) {
        this.msg = 'Form success send'
        this.error = false
        this.info = true

        this.username = ''
        this.email = ''
        this.services = []
        this.website = ''
        this.phone = ''
        this.description = ''

        setTimeout(() => {
          this.msg = ''
          this.error = false
          this.info = false
          this.$store.dispatch('resetMailStatus')
        }, 1500)

        setTimeout(() => {
          this.sendButtonStatus = true
          this.$emit('close', true)
        }, 2000)
      }

      if (val === null) {
        this.msg = 'Mail not send, Server error, please tell support@sirv.com'
        this.error = true
        this.info = false

        this.username = ''
        this.email = ''
        this.services = []
        this.website = ''
        this.phone = ''
        this.description = ''

        setTimeout(() => {
          this.msg = ''
          this.error = false
          this.info = false
          this.$store.dispatch('resetMailStatus')
        }, 1500)

        setTimeout(() => {
          this.sendButtonStatus = true
          this.$emit('close', true)
        }, 4000)
      }
    }
  },
  beforeMount() {
    this.fetch()
  },
  methods: {
    async fetch() {
      const { data } = await this.$axios.get(fullExpertsUrl)
      this.expertsData = JSON.parse(data)
    },
    sendMail() {
      if(this.sendButtonStatus === false) {
        return
      }
      this.msg = ""
      this.error = false
      this.info = false

      if(this.username.length < 3) {
        this.msg = 'Your name must be more 3 character'
        this.error = true
        return
      }
      if(this.email.indexOf('@') === -1) {
        this.msg = 'Enter valid email'
        this.error = true
        return
      }
      if(this.services.length === 0) {
        this.msg = 'Check services'
        this.error = true
        return
      }
      if(this.description === '') {
        this.msg = 'Plese tell us about your project'
        this.error = true
        return
      }

      this.$store.dispatch('sendMail', {
        'username'    : this.username,
        'email'       : this.email,
        'services'    : this.services,
        'website'     : this.website,
        'phone'       : this.phone,
        'description' : this.description
      })
      this.sendButtonStatus = false
    }
  },
}
</script>
