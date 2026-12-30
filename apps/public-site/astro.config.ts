// @ts-check

import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Static Site Generation (SSG): pre-renders all routes to static HTML at build time
  // for hosting on AWS S3 + CloudFront (no Node/SSR runtime required).
  output: 'static',
  site: 'https://communitylaunch.app',
  integrations: [
    mdx(),
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          es: 'es',
          ar: 'ar',
          zh: 'zh',
        },
      },
    }),
  ],
  i18n: {
    locales: ['en', 'es', 'ar', 'zh'],
    defaultLocale: 'en',
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    // biome-ignore lint/suspicious/noExplicitAny: Vite plugin type mismatch across peer versions
    plugins: [vanillaExtractPlugin() as any],
  },
});
