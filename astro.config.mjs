// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Served from GitHub Pages as a project site: https://shannonheylmun.github.io/canekauthor/
  // When moving to a custom domain: set `site` to the domain, remove `base`,
  // and add public/CNAME containing the bare domain. Links go through
  // src/lib/url.ts, so no page changes are needed.
  site: 'https://shannonheylmun.github.io',
  base: '/canekauthor',
  vite: {
    plugins: [tailwindcss()]
  }
});
