import { getCollection } from 'astro:content';
import { allLocales, defaultLocale, type Locale } from '@/config/i18n';

/**
 * Generates `getStaticPaths` entries for every published MDX page across all locales.
 * Maps `en/home.mdx` -> `/` and `es/home.mdx` -> `/es/`, while `en/mission.mdx` -> `/mission/`.
 * Falls back to the `defaultLocale` (`en`) entry when a localized page does not exist yet.
 */
export async function getPageStaticPaths() {
  const entries = await getCollection(
    // See content.config.ts that defines this 'pages'
    'pages',
    ({ data }) => data.status === 'published',
  );

  // Index all published entries by their full collection ID (e.g. "en/home", "es/mission")
  const entryById = new Map(entries.map((entry) => [entry.id, entry]));

  // Use the default locale's published pages as the canonical route list
  const canonicalEntries = entries.filter((entry) =>
    entry.id.startsWith(`${defaultLocale}/`),
  );

  return allLocales.flatMap((locale) =>
    canonicalEntries.map((defaultEntry) => {
      const [, ...rest] = defaultEntry.id.split('/') as [Locale, ...string[]];
      const pageSlug = rest.join('/');

      const localizedEntry = entryById.get(`${locale}/${pageSlug}`);
      const entry = localizedEntry ?? defaultEntry;
      const isFallback = !localizedEntry && locale !== defaultLocale;

      return {
        params: {
          locale: locale === defaultLocale ? undefined : locale,
          // We want the "home" content page to be on the root
          slug: pageSlug === 'home' ? undefined : pageSlug,
        },
        props: {
          entry,
          locale,
          isFallback,
        },
      };
    }),
  );
}
