// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ["@nuxtjs/tailwindcss"],

  css: ["~/assets/css/tokens.css", "~/assets/css/animations.css"],

  app: {
    head: {
      link: [
        // Google Fonts
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Fraunces:ital,wght@0,500;0,600;0,700;1,500&display=swap",
        },

        // Website Favicon
        {
          rel: "icon",
          type: "image/svg+xml",
          href: "/Icons/logo.svg",
        },
      ],
    },
  },

  compatibilityDate: "2025-07-15",

  devtools: {
    enabled: true,
  },
});
