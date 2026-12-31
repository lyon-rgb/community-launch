import { describe, expect, it } from 'vitest';
import { createI18nContext } from './i18n';
import { EXTERNAL_LINKS, getSiteNavigation, ROUTES } from './routes';

describe('getSiteNavigation', () => {
  it('builds unprefixed primary, footer, and legal links for English', () => {
    const i18n = createI18nContext({
      currentLocale: 'en',
      url: new URL('https://communitylaunch.app'),
    });

    const { primaryNav, footerNav, legalNav } = getSiteNavigation(i18n);

    expect(primaryNav.map((item) => item.href)).toEqual([
      `/${ROUTES.explore}/`,
      `/${ROUTES.start}/`,
      `/${ROUTES.learn}/`,
    ]);

    expect(footerNav.map((item) => item.href)).toEqual([
      `/${ROUTES.explore}/`,
      `/${ROUTES.start}/`,
      `/${ROUTES.howItWorks}/`,
      `/${ROUTES.learn}/`,
    ]);

    expect(legalNav.map((item) => item.href)).toEqual([
      `/${ROUTES.mission}/`,
      `/${ROUTES.safety}/`,
      `/${ROUTES.contact}/`,
      `/${ROUTES.privacy}/`,
      `/${ROUTES.terms}/`,
      EXTERNAL_LINKS.openSource,
    ]);
  });

  it('builds /es/ prefixed primary, footer, and legal links with Spanish labels', () => {
    const i18n = createI18nContext({
      currentLocale: 'es',
      url: new URL('https://communitylaunch.app'),
    });

    const { primaryNav, footerNav, legalNav } = getSiteNavigation(i18n);

    // Verify Spanish labels and `/es/` URL prefixes across all three nav groups
    expect(primaryNav[0]).toEqual({
      label: 'Explorar',
      href: `/es/${ROUTES.explore}/`,
    });
    expect(footerNav[2]).toEqual({
      label: 'Cómo funciona',
      href: `/es/${ROUTES.howItWorks}/`,
    });
    expect(legalNav[0]).toEqual({
      label: 'Misión',
      href: `/es/${ROUTES.mission}/`,
    });
  });
});
