import { defineConfig } from 'astro/config';

// Deployed as a GitHub Pages project site: https://devendrachavda.github.io/myResume/
export default defineConfig({
  site: 'https://devendrachavda.github.io',
  base: '/myResume',
  trailingSlash: 'ignore',
});
