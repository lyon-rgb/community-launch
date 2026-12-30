import { common } from './common';
import { home } from './home';
// import { mission } from './mission';

/**
 * Full English translation dictionary.
 *
 * `src/config/i18n.ts` derives `LocaleEntry` from `typeof en`, so every other locale
 * (`es/index.ts`, `ar/index.ts`, `zh/index.ts`) is required by TypeScript to export
 * this exact same object shape.
 */
export default {
  ...common,
  pages: {
    home,
  },
};
