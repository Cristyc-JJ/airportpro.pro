import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://airportpro.pro',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  compressHTML: true,
});
