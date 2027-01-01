import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Shared layout-driven MDX pages stored once under `src/content/pages/<slug>.mdx`.
 * Each page's localized `title` and `summary` live under `t.pages[entry.id]` in `src/config/locales/`.
 *
 * Future CMS note: This Zod schema acts as a build-time guardrail. If we later swap
 * `loader: glob(...)` for a headless CMS loader (e.g., Ghost CMS), this same schema
 * will validate incoming editor data and block broken/incomplete entries from deploying.
 *
 * @see https://docs.astro.build/en/recipes/i18n/#use-collections-for-translated-content
 */
const pages = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/pages' }),
  schema: z.object({
    // Controls whether Astro pre-renders this page into the production build.
    status: z.enum(['draft', 'published']).default('draft'),
  }),
});

export const collections = { pages };
