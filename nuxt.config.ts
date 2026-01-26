// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxt/eslint',
    '@nuxt/hints',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxt/test-utils',
    '@pinia/nuxt',
  ],

  css: ['normalize.css/normalize.css', '~/styles/base.scss'],

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@use "~/styles/_colors.scss" as *;@use "~/styles/_mixins.scss" as *;',
        },
      },
    },
  },

  app: {
    head: {
      title: 'Yugin - админ панель',
      htmlAttrs: {
        lang: 'ru',
      },
    },
  },

  runtimeConfig: {
    public: {
      supabaseUrl: process.env.SUPABASE_URL,
      supabaseKey: process.env.SUPABASE_PUBLIC_KEY,
    },
  },
})