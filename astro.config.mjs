import { defineConfig } from 'astro/config';
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
// Storyblok wird seit @storyblok/astro 11 nicht mehr als Integration
// eingebunden: API-Client und Block-Registry liegen in src/utils/storyblok.ts
// und src/storyblok/registry.ts.
export default defineConfig({
  markdown: {
    shikiConfig: {
      theme: "css-variables",
      wrap: true,
    }
  },
  site: 'https://blog.gnadlinger.me',
  // Ein Beitrag hat genau eine URL: /blog/slug/. Vercel leitet die Variante
  // ohne Slash per 308 dorthin um (vercel.json), damit Google nicht zwei
  // Adressen mit demselben Inhalt crawlt und eine davon als "Alternative page
  // with proper canonical tag" aussortiert.
  trailingSlash: 'always',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
