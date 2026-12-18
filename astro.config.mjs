import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://c6thunder.github.io',
  base: '/thunder.github.io',
  trailingSlash: 'always',
  build: { format: 'directory' }
});
