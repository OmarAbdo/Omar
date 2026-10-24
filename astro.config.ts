import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://omar-abdo.com",
  trailingSlash: "always",
  build: { format: "directory" },
  markdown: {
    shikiConfig: {
      themes: { light: "github-light-high-contrast", dark: "github-dark-high-contrast" },
      wrap: false,
    },
  },
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith("/stats/"),
      i18n: { defaultLocale: "en", locales: { en: "en", de: "de", ar: "ar" } },
    }),
  ],
});
