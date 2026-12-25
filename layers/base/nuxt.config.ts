import { fileURLToPath } from "node:url";

// Shared by every domain layer. It must not depend on any of them.
// See docs/adr/0002-nuxt-layers-by-domain.md.
export default defineNuxtConfig({
  css: [fileURLToPath(new URL("./app/assets/css/main.css", import.meta.url))],
});
