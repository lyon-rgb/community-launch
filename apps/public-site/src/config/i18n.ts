import { getRelativeLocaleUrl, pathHasLocale } from 'astro:i18n';

export const translations = {
  en: {
    label: 'English',
    shortLabel: 'EN',
    site: {
      title: 'Community Launch',
      slogan: "Let's start a community.",
    },
    nav: {
      ariaPrimary: 'Primary navigation',
      ariaLanguage: 'Language',
      home: 'Home',
      howItWorks: 'How it works',
      start: 'Start a community',
      resources: 'Resources',
      mission: 'Mission',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      contact: 'Contact',
    },
    footer: {
      ariaNav: 'Footer navigation',
      ariaLegal: 'Legal',
      rights: 'All rights reserved.',
    },
    theme: {
      dark: 'Dark mode',
      light: 'Light mode',
      ariaToggle: 'Toggle dark and light mode',
    },
  },
  es: {
    label: 'Español',
    shortLabel: 'ES',
    site: {
      title: 'Community Launch',
      slogan: 'Iniciemos una comunidad.',
    },
    nav: {
      ariaPrimary: 'Navegación principal',
      ariaLanguage: 'Idioma',
      home: 'Inicio',
      howItWorks: 'Cómo funciona',
      start: 'Iniciar una comunidad',
      resources: 'Recursos',
      mission: 'Misión',
      privacy: 'Política de privacidad',
      terms: 'Términos de servicio',
      contact: 'Contacto',
    },
    footer: {
      ariaNav: 'Navegación del pie de página',
      ariaLegal: 'Aviso legal',
      rights: 'Todos los derechos reservados.',
    },
    theme: {
      dark: 'Modo oscuro',
      light: 'Modo claro',
      ariaToggle: 'Cambiar entre modo oscuro y claro',
    },
  },
} as const;

export type Locale = keyof typeof translations;
export type LocaleEntry = (typeof translations)[Locale];

export const defaultLocale: Locale = 'en';
export const allLocales = Object.keys(translations) as Locale[];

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
 * */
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
  /** Active, validated locale key (e.g. `"en"` or `"es"`). */
  locale: Locale;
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
 * @returns An {@link I18nContext} with the active locale, translation map, URL builders, and alternates.
 */
export function createI18nContext(astro: { currentLocale?: string; url: URL }) {
  const locale = resolveLocale(astro.currentLocale);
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
    t,
    href,
    switchLocaleHref,
    alternates: languageOptions(locale),
  };
}
