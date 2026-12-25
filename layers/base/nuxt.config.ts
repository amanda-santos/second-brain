import { fileURLToPath } from "node:url";

export default defineNuxtConfig({
  css: [fileURLToPath(new URL("./app/assets/css/main.css", import.meta.url))],
});
