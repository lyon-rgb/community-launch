import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Localized long-form pages stored under `src/content/pages/<locale>/<slug>.mdx`.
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
    title: z.string(),
    summary: z.string(),
    status: z.enum(['draft', 'published']).default('draft'),
  }),
});

export const collections = { pages };
