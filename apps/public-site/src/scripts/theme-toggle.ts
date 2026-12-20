/** Supported color themes applied to `<html data-theme="...">`. */
export type Theme = 'light' | 'dark';

/**
 * Persists the user's explicit theme preference in a 1-year first-party cookie.
 */
function saveThemeCookie(theme: Theme): void {
  const maxAgeSeconds = 31_536_000; // 60s * 60m * 24h * 365d

  if ('cookieStore' in window) {
    void window.cookieStore.set({
      name: 'theme',
      value: theme,
      // `path=/` makes the cookie readable across every route (e.g. `/`, `/mission/`, `/es/mission/`)
      path: '/',
      expires: Date.now() + maxAgeSeconds * 1000,
      // `SameSite=Lax` is the standard safe default for first-party preference cookies
      sameSite: 'lax',
    });
    return;
  }

  // biome-ignore lint/suspicious/noDocumentCookie: Fallback for browsers without Cookie Store API
  document.cookie = `theme=${theme}; path=/; max-age=${maxAgeSeconds}; SameSite=Lax`;
}

/**
 * Attaches a single delegated click listener to `document` for any `[data-theme-toggle]` button.
 *
 * When clicked, it:
 * 1. Reads the current theme from `<html data-theme="...">` (set initially by the `<head>` script).
 * 2. Toggles between `'light'` and `'dark'` and updates `document.documentElement.dataset.theme`
 *    so Vanilla Extract / CSS `:root[data-theme="..."]` tokens swap immediately.
 * 3. Persists the choice in a 1-year `theme` cookie so future page loads remember the user's pick.
 *
 * @returns {void}
 */
export function initThemeToggle(): void {
  // Use event delegation on `document` so one listener handles any number of toggle buttons on the page
  document.addEventListener('click', (event: MouseEvent) => {
    // `event.target` might be a child `<span>` inside the `<button>`, so `.closest()` walks up the DOM
    // to check whether the click happened inside an element marked with `[data-theme-toggle]`
    const button = (event.target as Element | null)?.closest(
      '[data-theme-toggle]',
    );

    // Ignore clicks anywhere else on the page
    if (!button) return;

    // Inspect `<html data-theme="...">` and flip to the opposite theme
    const currentTheme = document.documentElement.dataset.theme;
    const newTheme: Theme = currentTheme === 'dark' ? 'light' : 'dark';

    // Update `data-theme` on `<html>` (`:root`) so CSS theme variables react instantaneously
    document.documentElement.dataset.theme = newTheme;

    saveThemeCookie(newTheme);
  });
}
