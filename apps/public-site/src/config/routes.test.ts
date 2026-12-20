import { describe, expect, it } from 'vitest';
import { createI18nContext } from './i18n';
import { getSiteNavigation, ROUTES } from './routes';

describe('getSiteNavigation', () => {
  it('builds unprefixed primary and legal links for English', () => {
    const i18n = createI18nContext({
      currentLocale: 'en',
      url: new URL('https://communitylaunch.org'),
    });

    const { primaryNav, legalNav } = getSiteNavigation(i18n);

    expect(primaryNav.map((item) => item.href)).toEqual([
      `/${ROUTES.howItWorks}/`,
      `/${ROUTES.start}/`,
      `/${ROUTES.resources}/`,
      `/${ROUTES.mission}/`,
    ]);

    expect(legalNav.map((item) => item.href)).toEqual([
      `/${ROUTES.privacy}/`,
      `/${ROUTES.terms}/`,
      `/${ROUTES.contact}/`,
    ]);
  });

  it('builds /es/ prefixed primary and legal links with Spanish labels', () => {
    const i18n = createI18nContext({
      currentLocale: 'es',
      url: new URL('https://communitylaunch.org'),
    });

    const { primaryNav, legalNav } = getSiteNavigation(i18n);

    // Verify Spanish labels and `/es/` URL prefixes on primary and legal items
    expect(primaryNav[0]).toEqual({
      label: 'Cómo funciona',
      href: `/es/${ROUTES.howItWorks}/`,
    });
    expect(legalNav[0]).toEqual({
      label: 'Política de privacidad',
      href: `/es/${ROUTES.privacy}/`,
    });
  });
});
