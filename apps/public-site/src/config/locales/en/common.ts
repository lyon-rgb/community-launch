/**
 * Shared UI strings used across the site shell (header, navigation, footer,
 * language switcher, and theme toggle).
 *
 * `src/config/i18n.ts` derives `LocaleEntry` from `typeof en`, so every other
 * locale (`es`, `ar`, `zh`) must export this exact same structure.
 */
export const common = {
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
    explore: 'Explore',
    learn: 'Learn',
    safety: 'Community Safety',
    openSource: 'Open Source (GitHub)',
    start: 'Start a community',
    resources: 'Resources',
    mission: 'Mission',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    contact: 'Contact',
    skipToContent: 'Skip to Main Content',
  },
  footer: {
    ariaNav: 'Footer navigation',
    ariaLegal: 'Legal',
    rights: 'All rights reserved.',
  },
  theme: {
    dark: 'Dark mode',
    light: 'Light mode',
  },
};
