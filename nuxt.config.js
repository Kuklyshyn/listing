const path = require('path');

module.exports = {
  /*
  ** Headers of the page
  */
  head: {
    title: 'experts-directory',
    htmlAttrs: {
      lang: 'en',
    },
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { hid: 'description', name: 'description', content: 'Sirv experts directory' }
    ],
    link: [
      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css?family=Source+Sans+Pro:200,300,400,600&display=swap&subset=cyrillic' },
      { rel: 'stylesheet', href: '/libs/bootstrap/bootstrap-reboot.min.css' },
    ],
    script: [
      { src: 'https://scripts.sirv.com/sirvjs/v3/sirv.js' },
    ],
  },
  css: [
    // CSS-файл в проекте
    '@/assets/scss/main.scss',
  ],
  /*
  ** Customize the progress bar color
  */
  loading: { color: '#3B8070' },
  /*
  ** Build configuration
  */
  modules: [
    '@nuxtjs/axios',
    '@nuxtjs/proxy',
    ['nuxt-sass-resources-loader', '@/assets/scss/main.scss'],
  ],
  plugins: [
    { ssr: false, src: '~plugins/googlemaps.js' }
  ],
  axios: {
    baseURL: 'https://experts.sirv.com/backend/wp-json/api/v2/',
    prefix: 'backend/wp-json/api/v2/',
    proxy: true
  },
  proxy: {
   '/backend/wp-json/api/v2/': { target: 'https://experts.sirv.com', pathRewrite: {'^https://experts.sirv.com/backend/wp-json/api/v2/': ''}},
   changeOrigin: true
  },
  router: {
    extendRoutes (routes, resolve) {
      routes.push({
        name: 'page404',
        path: '*',
        component: resolve(__dirname, 'pages/404.vue')
      })
    }
  },
  resolve: {
    // for WebStorm
    alias: {
      '@': path.resolve(__dirname),
      '~': path.resolve(__dirname)
    }
  },
  build: {
    /*
    ** Run ESLint on save
    */
    extractCSS: true,
    extend (config, { isDev, isClient }) {
      if (isDev && isClient) {
        config.module.rules.push({
          enforce: 'pre',
          test: /\.(js|vue)$/,
          loader: 'eslint-loader',
          exclude: /(node_modules)/
        })
      }
    }
  }
}
