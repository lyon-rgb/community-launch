import { getCollection } from 'astro:content';
import { defaultLocale, type Locale } from '@/config/i18n';

/**
 * Generates `getStaticPaths` entries for every published MDX page across all locales.
 * Maps `en/home.mdx` -> `/` and `es/home.mdx` -> `/es/`, while `en/mission.mdx` -> `/mission/`.
 */
export async function getPageStaticPaths() {
  const entries = await getCollection(
    // See content.config.ts that defines this 'pages'
    'pages',
    ({ data }) => data.status === 'published',
  );

  return entries.map((entry) => {
    const [locale, ...rest] = entry.id.split('/') as [Locale, ...string[]];
    const pageSlug = rest.join('/');

    return {
      params: {
        locale: locale === defaultLocale ? undefined : locale,
        // We want the "home" content page to be on the root
        slug: pageSlug === 'home' ? undefined : pageSlug,
      },
      props: { entry },
    };
  });
}
