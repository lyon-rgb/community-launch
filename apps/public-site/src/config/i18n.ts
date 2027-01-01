import { getRelativeLocaleUrl, pathHasLocale } from 'astro:i18n';
import ar from './locales/ar/index';
import en from './locales/en/index';
import es from './locales/es/index';
import zh from './locales/zh/index';

export type LocaleEntry = typeof en;

export const translations = {
  en,
  es,
  ar,
  zh,
} satisfies Record<string, LocaleEntry>;

export type Locale = keyof typeof translations;

export const defaultLocale: Locale = 'en';
export const allLocales = Object.keys(translations) as Locale[];

export const isRtlLocale = (locale: Locale): boolean => locale === 'ar';
export const getDirection = (locale: Locale): 'rtl' | 'ltr' =>
  isRtlLocale(locale) ? 'rtl' : 'ltr';

/**
 * Narrows a raw locale string (such as `Astro.currentLocale`) to a supported `Locale` key.
 *
 * Uses `Object.hasOwn` so inherited `Object.prototype` keys (e.g. `"toString"`) are rejected,
 * falling back to `defaultLocale` when `raw` is `undefined`, empty, or not defined in `translations`.
 */
export const resolveLocale = (raw: string | undefined): Locale =>
  raw && Object.hasOwn(translations, raw) ? (raw as Locale) : defaultLocale;

/**
 * This provides the OTHER languages than the one selected.
 * Used for showing the other language options in a dropdown.
 */
export const languageOptions = (locale: Locale): Array<[Locale, LocaleEntry]> =>
  (Object.entries(translations) as Array<[Locale, LocaleEntry]>).filter(
    ([candidateLocale]) => candidateLocale !== locale,
  );

/**
 * Generates static route entries for Astro's `getStaticPaths()` under `[...locale]` pages.
 *
 * Sets `params.locale` to `undefined` for `defaultLocale` so the rest parameter omits the
 * prefix at the top level (e.g. `/` or `/mission`), while non-default locales emit prefixed
 * paths (e.g. `/es/` or `/es/mission`). Passes the resolved `locale` through `props`
 * so pages always receive a concrete key even when `params.locale` is `undefined`.
 *
 * @see https://docs.astro.build/en/guides/routing
 */
export const localeStaticPaths = () =>
  // Turn every top-level key in `translations` (e.g. "en", "es", "fr") into a static route entry
  (Object.keys(translations) as Locale[]).map((locale) => ({
    // Omit the `[...locale]` URL segment for `defaultLocale` (`/`), prefix all others (`/es/`, `/fr/`)
    params: { locale: locale === defaultLocale ? undefined : locale },
    // Pass the concrete locale string to `Astro.props` so pages still know it's `"en"` when `params.locale` is `undefined`
    props: { locale },
  }));

export type I18nContext = {
  /** Active, validated locale key (e.g. `"en"`, `"es"`, `"ar"`, or `"zh"`). */
  locale: Locale;
  /** Document text direction (`"rtl"` for Arabic, `"ltr"` otherwise). */
  dir: 'rtl' | 'ltr';
  /** Translation dictionary for the active locale. */
  t: LocaleEntry;
  /** Builds a localized URL for another page in the active locale (e.g. `href("mission")` -> `"/es/mission/"`). */
  href: (path?: string) => string;
  /** Builds the URL for the *current* route in a different locale (e.g. while on `"/es/mission/"`, `switchLocaleHref("en")` -> `"/mission/"`). */
  switchLocaleHref: (targetLocale: Locale) => string;
  /** Alternate `[locale, entry]` pairs excluding the active locale, for language switchers. */
  alternates: Array<[Locale, LocaleEntry]>;
};

/**
 * Builds localized strings and URL helpers for an Astro component or page request.
 *
 * @param astro - Subset of the `Astro` global (`currentLocale` and `url`) for the active request.
 * @returns An {@link I18nContext} with the active locale, direction, translation map, URL builders, and alternates.
 */
export function createI18nContext(astro: {
  currentLocale?: string;
  url: URL;
}): I18nContext {
  const locale = resolveLocale(astro.currentLocale);
  const dir = getDirection(locale);
  const t = translations[locale];

  // Split pathname into non-empty segments (e.g. "/es/mission/" -> ["es", "mission"])
  const segments = astro.url.pathname.split('/').filter(Boolean);
  // Drop the leading locale segment if present so routeSlug is locale-free (e.g. "mission" or "")
  const routeSlug = pathHasLocale(astro.url.pathname)
    ? segments.slice(1).join('/')
    : segments.join('/');

  const href = (path = '') => getRelativeLocaleUrl(locale, path);
  const switchLocaleHref = (targetLocale: Locale) =>
    getRelativeLocaleUrl(targetLocale, routeSlug);

  return {
    locale,
    dir,
    t,
    href,
    switchLocaleHref,
    alternates: languageOptions(locale),
  };
}
