import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { site } from './src/config/site.ts';

// Site statique pour https://yan1up.ca.
// L'adresse canonique vit dans src/config/site.ts : on l'importe ici
// pour que le sitemap, le flux RSS et les balises Open Graph restent alignés.
export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
