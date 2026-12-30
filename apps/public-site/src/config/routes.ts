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
  explore: 'explore',
  start: 'start-a-community',
  newCommunity: 'communities/new',
  learn: 'learn',
  login: 'login',
  howItWorks: 'how-it-works',
  graduation: 'resources/graduation',
  library: 'resources/library',
  safety: 'resources/safety',
  socialConnection: 'resources/social-connection',
  otherOptions: 'resources/other-options',
  mission: 'mission',
  privacy: 'legal/privacy',
  terms: 'legal/terms',
  contact: 'contact',
} as const;

export type RouteSlug = (typeof ROUTES)[keyof typeof ROUTES];

/**
 * External URLs referenced across navigation and content pages.
 *
 * By design, all links across the public site open in the same tab (no `target="_blank"`)
 * to preserve browser Back-button history, respect user tab control, and follow WCAG 3.2.5
 * accessibility guidance. Reserve `target="_blank"` only for links inside interactive forms
 * where navigating away would discard unsaved user input.
 */
export const EXTERNAL_LINKS = {
  loveLibraries:
    'https://ilovelibraries.org/take-action-for-our-libraries/become-a-library-friend/',
  fundLibraries:
    'https://www.ala.org/advocacy/federal-resources/fund-libraries',
  findLibraries: 'https://www.usa.gov/libraries',
  researchLoneliness:
    'https://www.govinfo.gov/app/details/GOVPUB-HE20-PURL-gpo212387',
  deepConnectionNomad:
    'https://genki.world/guide/mental-health/how-to-be-less-lonely-as-a-nomad',
  openSource: 'https://github.com/lyon-rgb/community-launch',
  openSourceIssues: 'https://github.com/lyon-rgb/community-launch/issues',
  contactEmail: 'mailto:hello@communitylaunch.app',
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
  footerNav: NavLink[];
  legalNav: NavLink[];
} {
  return {
    primaryNav: [
      { href: href(ROUTES.explore), label: t.nav.explore },
      { href: href(ROUTES.start), label: t.nav.start },
      { href: href(ROUTES.learn), label: t.nav.learn },
    ],
    footerNav: [
      { href: href(ROUTES.explore), label: t.nav.explore },
      { href: href(ROUTES.start), label: t.nav.start },
      { href: href(ROUTES.howItWorks), label: t.nav.howItWorks },
      { href: href(ROUTES.learn), label: t.nav.learn },
    ],
    legalNav: [
      { href: href(ROUTES.mission), label: t.nav.mission },
      { href: href(ROUTES.safety), label: t.nav.safety },
      { href: href(ROUTES.contact), label: t.nav.contact },
      { href: href(ROUTES.privacy), label: t.nav.privacy },
      { href: href(ROUTES.terms), label: t.nav.terms },
      { href: EXTERNAL_LINKS.openSource, label: t.nav.openSource },
    ],
  };
}
