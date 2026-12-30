import { getCollection } from 'astro:content';
import { allLocales, defaultLocale } from '@/config/i18n';

/**
 * Generates `getStaticPaths` entries for every published MDX page across all locales.
 *
 * How URL mapping works:
 * - `home.mdx` + `en` (`defaultLocale`) -> `/`
 * - `home.mdx` + `es`                   -> `/es/`
 * - `mission.mdx` + `en`                -> `/mission/`
 * - `mission.mdx` + `es`                -> `/es/mission/`
 *
 * Because TypeScript guarantees every locale has identical translation keys at compile
 * time, every locale renders the same shared MDX layout without runtime fallback checks.
 */
export async function getPageStaticPaths() {
  // Fetch all published shared MDX pages (e.g., `home`, `mission`, `how-it-works`), content.config.ts defines `pages`
  const entries = await getCollection(
    'pages',
    ({ data }) => data.status === 'published',
  );

  // Cross-join every locale with every published page to generate all static routes.
  return allLocales.flatMap((locale) =>
    entries.map((entry) => ({
      params: {
        // Omit the `[...locale]` URL prefix for the default locale (`en` -> `/`),
        // while keeping prefixes for all other locales (`es` -> `/es/`).
        locale: locale === defaultLocale ? undefined : locale,
        // Map `home.mdx` (`entry.id === 'home'`) to the root path (`undefined`),
        // and use the filename slug for all other pages (e.g., `'mission'`).
        slug: entry.id === 'home' ? undefined : entry.id,
      },
      props: {
        entry,
        locale,
      },
    })),
  );
}
