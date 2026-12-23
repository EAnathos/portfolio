// @ts-check
import { defineConfig } from "astro/config";
import node from "@astrojs/node";

// https://astro.build/config
export default defineConfig({
  site: "https://anathos.me",
  adapter: node({ mode: "standalone" }),
  // Behind nginx, Astro only trusts the public host if it is listed here.
  // Without it, the contact form is rejected as a cross-site request.
  security: {
    allowedDomains: [{ hostname: "anathos.me", protocol: "https" }],
  },
  i18n: {
    defaultLocale: "fr",
    locales: ["fr", "en"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    server: {
      allowedHosts: ["anathos.me"],
    },
    preview: {
      allowedHosts: ["anathos.me"],
    },
  },
});
