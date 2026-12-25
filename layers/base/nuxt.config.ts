import { fileURLToPath } from "node:url";

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineNuxtConfig({
  css: [fileURLToPath(new URL("./app/assets/css/main.css", import.meta.url))],

  i18n: {
    baseUrl: productionHost ? `https://${productionHost}` : "http://localhost:3000",
    defaultLocale: "en",
    locales: [
      { code: "en", language: "en-US", name: "English", file: "en.json" },
      { code: "pt", language: "pt-BR", name: "Português", file: "pt.json" },
    ],
  },
});
