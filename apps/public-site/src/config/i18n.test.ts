import { describe, expect, it } from 'vitest';
import { createI18nContext, defaultLocale, resolveLocale } from './i18n';

describe('resolveLocale', () => {
  it('returns supported locales as-is', () => {
    expect(resolveLocale('en')).toBe('en');
    expect(resolveLocale('es')).toBe('es');
  });

  it('falls back to defaultLocale for undefined, unknown, or inherited prototype keys', () => {
    // Missing locale param (e.g. default root route) falls back safely
    expect(resolveLocale(undefined)).toBe(defaultLocale);
    // Unsupported locale string falls back to defaultLocale
    expect(resolveLocale('fr')).toBe(defaultLocale);
    // Inherited Object.prototype property is rejected by Object.hasOwn
    expect(resolveLocale('toString')).toBe(defaultLocale);
  });
});

describe('createI18nContext', () => {
  it('builds unprefixed paths for default locale (en)', () => {
    const i18n = createI18nContext({
      currentLocale: 'en',
      url: new URL('https://communitylaunch.app'),
    });

    expect(i18n.locale).toBe('en');
    expect(i18n.t.shortLabel).toBe('EN');
    // Default locale omits `/en/` prefix and normalizes trailing slashes
    expect(i18n.href()).toBe('/');
    expect(i18n.href('mission')).toBe('/mission/');
    expect(i18n.href('/how-it-works/')).toBe('/how-it-works/');
    // Switching from `/` to Spanish prefixes `/es/`
    expect(i18n.switchLocaleHref('es')).toBe('/es/');
    // Alternates list excludes the currently active locale (`en`)
    expect(i18n.alternates).toHaveLength(3);
    expect(i18n.alternates[0]?.[0]).toBe('es');
    expect(i18n.alternates[1]?.[0]).toBe('ar');
    expect(i18n.alternates[2]?.[0]).toBe('zh');
  });

  it('builds /es/ prefixed paths and switches back to English cleanly', () => {
    const i18n = createI18nContext({
      currentLocale: 'es',
      url: new URL('https://example.com' + '/es/mission/'),
    });

    expect(i18n.locale).toBe('es');
    expect(i18n.t.shortLabel).toBe('ES');
    // Non-default locale prefixes `/es/` on both root and sub-pages
    expect(i18n.href()).toBe('/es/');
    expect(i18n.href('resources')).toBe('/es/resources/');
    // Switching from `/es/mission/` back to English strips `/es`
    expect(i18n.switchLocaleHref('en')).toBe('/mission/');
    expect(i18n.alternates[0]?.[0]).toBe('en');
  });
});
