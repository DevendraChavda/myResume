import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Deployed as a GitHub Pages project site: https://devendrachavda.github.io/myResume/
export default defineConfig({
  site: 'https://devendrachavda.github.io',
  base: '/myResume',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => page.endsWith('/') })],
});
