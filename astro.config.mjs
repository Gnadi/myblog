import { defineConfig } from 'astro/config';
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
// Storyblok wird seit @storyblok/astro 11 nicht mehr als Integration
// eingebunden: API-Client und Block-Registry liegen in src/utils/storyblok.ts
// und src/storyblok/registry.ts.
export default defineConfig({
  // Beiträge kommen aus Storyblok (Markdown via marked, Hervorhebung via
  // highlight.js). Astros eigene Markdown-Hervorhebung (Shiki) wird nicht
  // genutzt und ist mit der CSP unten nicht vereinbar.
  markdown: {
    syntaxHighlight: false,
  },
  site: 'https://blog.gnadlinger.me',
  // Ein Beitrag hat genau eine URL: /blog/slug/. Vercel leitet die Variante
  // ohne Slash per 308 dorthin um (vercel.json), damit Google nicht zwei
  // Adressen mit demselben Inhalt crawlt und eine davon als "Alternative page
  // with proper canonical tag" aussortiert.
  trailingSlash: 'always',
  integrations: [sitemap()],
  // Content Security Policy: Astro berechnet zur Build-Zeit Hashes für alle
  // eigenen Skripte und schreibt sie als <meta>-CSP in jede Seite. Damit
  // laufen nur Skripte, die aus diesem Repository stammen. frame-ancestors
  // kann nicht per <meta> gesetzt werden und steht deshalb in vercel.json.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        // Beitragsbilder kommen vom Storyblok-CDN (a.storyblok.com, für die
        // Bild-Vollansicht a2.storyblok.com, je nach Region a-<region>.…).
        "img-src 'self' data: https://*.storyblok.com",
        "font-src 'self' data:", // kleine Schriftdateien bettet Vite als data:-URL ein
        // Bild-Download in der Vollansicht (fetch) und Vercel Analytics.
        "connect-src 'self' https://*.storyblok.com",
        "manifest-src 'self'",
        "worker-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "upgrade-insecure-requests",
      ],
      // Mehrere Komponenten nutzen style-Attribute (z. B. aspect-ratio); die
      // lassen sich nicht per Hash freigeben. Inline-Styles sind daher
      // erlaubt – der XSS-Schutz hängt an script-src, das strikt bleibt.
      styleDirective: {
        resources: ["'self'", "'unsafe-inline'"],
      },
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
