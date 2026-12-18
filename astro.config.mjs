import { defineConfig } from 'astro/config';
import portfolioSEO from './scripts/portfolio-seo.mjs';

export default defineConfig({
  site: 'https://averymoon.co',
  base: '/',
  integrations: [portfolioSEO()],
  build: {
    format: 'directory'
  }
});
