// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';

// https://astro.build/config
export default defineConfig({
  // Static Site Generation (SSG): pre-renders all routes to static HTML at build time
  // for hosting on AWS S3 + CloudFront (no Node/SSR runtime required).
  output: 'static',
  integrations: [mdx(), react()],
  i18n: {
    locales: ['en', 'es'],
    defaultLocale: 'en',
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [...vanillaExtractPlugin()],
  },
});