// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://sinannar.github.io',
  base: '/',
  outDir: 'dist',
  integrations: [mdx(), sitemap()],
  redirects: {
    '/workshops': '/resources/?type=workshop',
    '/workshops/[...slug]': '/resources/[...slug]',
  },
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark-dimmed',
      },
      wrap: true,
    },
  },
});