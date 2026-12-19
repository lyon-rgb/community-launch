import type { I18nContext } from '@/config/i18n';

/** A single localized navigation item with its resolved URL and translated label. */
export type NavLink = {
  /** Localized route path (e.g. `"/mission/"` or `"/es/mission/"`). */
  href: string;
  /** Translated link text displayed to the user. */
  label: string;
};

/**
 * Canonical route slugs for the site.
 * Single source of truth used to build localized URLs across Header, Footer, and pages.
 */
export const ROUTES = {
  home: '',
  howItWorks: 'how-it-works',
  start: 'start-a-community',
  resources: 'resources',
  mission: 'mission',
  privacy: 'privacy',
  terms: 'terms',
  contact: 'contact',
} as const;

/**
 * Builds localized navigation link lists for shared site elements (Header and Footer).
 *
 * @param i18n - Active {@link I18nContext} providing `href` and translated `t` strings.
 * @returns Pre-resolved `primaryNav` and `legalNav` arrays ready for template mapping.
 */
export function getSiteNavigation({
  href,
  t,
}: Pick<I18nContext, 'href' | 't'>): {
  primaryNav: NavLink[];
  legalNav: NavLink[];
} {
  return {
    primaryNav: [
      { href: href(ROUTES.howItWorks), label: t.nav.howItWorks },
      { href: href(ROUTES.start), label: t.nav.start },
      { href: href(ROUTES.resources), label: t.nav.resources },
      { href: href(ROUTES.mission), label: t.nav.mission },
    ],
    legalNav: [
      { href: href(ROUTES.privacy), label: t.nav.privacy },
      { href: href(ROUTES.terms), label: t.nav.terms },
      { href: href(ROUTES.contact), label: t.nav.contact },
    ],
  };
}
