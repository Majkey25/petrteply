import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://majkey25.github.io',
  base: '/petrteply/',
  trailingSlash: 'always',
  output: 'static',
  build: { inlineStylesheets: 'always' },
});
