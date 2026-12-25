// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    "@nuxt/eslint",
    "@nuxt/ui",
    "@nuxt/a11y",
    "@nuxt/hints",
    "@nuxt/image",
    "@nuxt/test-utils/module",
    "@nuxtjs/i18n",
  ],

  devtools: {
    enabled: true,
  },

  ui: {
    eslint: {
      rules: {
        "no-unknown-classes": "error",
        "no-conflicting-classes": "error",
        "no-palette-colors": "error",
      },
    },
  },

  routeRules: {
    "/": { prerender: true },
  },

  typescript: {
    nodeTsConfig: {
      include: ["../*.config.ts"],
    },
  },

  compatibilityDate: "2026-06-30",

  eslint: {
    config: {
      stylistic: false,
    },
  },
});
