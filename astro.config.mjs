import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://ki-peinture.ch',
  output: 'static',
  integrations: [sitemap()],
  compressHTML: true,
  prefetch: true,
});
