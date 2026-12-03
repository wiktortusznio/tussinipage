// @ts-check
import { defineConfig } from 'astro/config';

// Na GitHub Pages strona działa pod adresem https://LOGIN.github.io/NAZWA-REPO/
// SITE i BASE_PATH ustawia automatycznie plik .github/workflows/deploy.yml.
// Lokalnie (npm run dev) strona działa po prostu pod http://localhost:4321/
export default defineConfig({
  site: process.env.SITE || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
});
