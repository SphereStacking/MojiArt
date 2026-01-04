export default defineNuxtConfig({
  modules: ['@nuxtjs/i18n'],

  app: {
    head: {
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png' },
      ],
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: [{
      code: 'en',
      name: 'English',
    }, {
      code: 'ja',
      name: '日本語',
    }],
  },

  // Pre-render API route to avoid SQLite issues on serverless
  $production: {
    routeRules: {
      '/api/v1/arts': { prerender: true },
    },
  },

  compatibilityDate: '2024-07-11',
})
