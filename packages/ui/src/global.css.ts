import { globalStyle } from '@vanilla-extract/css';
import { vars } from './tokens.css';

// Ensures padding and border are included inside an element's width
// rather than added on top, preventing horizontal scrollbars on mobile
// or zoomed screens.
globalStyle('*, *::before, *::after', {
  boxSizing: 'border-box',
});

globalStyle(':root[data-theme="light"]', {
  colorScheme: 'light',
});

globalStyle(':root[data-theme="dark"]', {
  colorScheme: 'dark',
});

// Tints native checkboxes, radio buttons, range sliders,
// and <progress> bars with Community Launch brand purple
// instead of default browser blue.
globalStyle(':root', {
  accentColor: vars.color.accent,
});

// Sets default font and line height while keeping the root font size at 100%
// so user browser font-size settings and 200%+ text zoom scale smoothly.
globalStyle('html', {
  // Percentage root font size preserves user browser font & zoom settings
  fontFamily: vars.font.body,
  fontSize: '100%',
  lineHeight: vars.lineHeight.normal,
  WebkitTextSizeAdjust: '100%',
});

// Removes the browser's default 8px margin, applies the theme's canvas
// background and primary text colors, and uses a full-height flex column
// so <Footer /> stays pushed to the bottom on short pages.
globalStyle('body', {
  margin: 0,
  backgroundColor: vars.color.bgCanvas,
  color: vars.color.textPrimary,
  fontSize: vars.fontSize.base,
  minHeight: '100dvh',
  display: 'flex',
  flexDirection: 'column',
});

// Draws a high-contrast 3px keyboard focus ring around links, buttons,
// and inputs when navigating with Tab, without showing outlines on mouse clicks.
globalStyle(':focus-visible', {
  outline: `3px solid ${vars.color.focusRing}`,
  outlineOffset: '3px',
  borderRadius: vars.radius.sm,
});

// ================ Apply general styling to standard semantic HTML ================
// Semantic heading hierarchy
globalStyle('h1, h2, h3, h4', {
  fontFamily: vars.font.heading,
  lineHeight: vars.lineHeight.tight,
  marginTop: 0,
  marginBottom: vars.space[4],
  textWrap: 'balance',
});

globalStyle('h1', { fontSize: vars.fontSize['3xl'], fontWeight: 700 });
globalStyle('h2', { fontSize: vars.fontSize['2xl'], fontWeight: 700 });
globalStyle('h3', { fontSize: vars.fontSize.xl, fontWeight: 600 });
globalStyle('h4', { fontSize: vars.fontSize.lg, fontWeight: 600 });

globalStyle('p', {
  marginTop: 0,
  marginBottom: vars.space[4],
  lineHeight: vars.lineHeight.relaxed,
  maxWidth: '85ch',
});

globalStyle('a', {
  color: vars.color.accent,
  textUnderlineOffset: '0.2em',
  // Overriding the default so there are no gaps in underline
  textDecorationSkipInk: 'none',
});

globalStyle('a:hover', {
  color: vars.color.accentHover,
});

// Force form controls match the page typography, dark mode text color, and browser zoom
globalStyle('button, input, select, textarea', {
  font: 'inherit',
  color: 'inherit',
});

globalStyle('main img', {
  display: 'block',
  maxWidth: '100%',
  height: 'auto',
  borderRadius: vars.radius.lg,
});

// Expands <main> to fill available vertical space (parent is flexDirection: 'column'),
// centers the page content within a readable container width,
// and adds responsive side/top/bottom breathing room.
globalStyle('main', {
  flex: 1,
  width: '100%',
  maxWidth: vars.layout.maxWidth,
  marginInline: 'auto',
  paddingInline: 'clamp(1rem, 3vw, 2rem)',
  paddingBlock: vars.space[8],
});

globalStyle('main ul, main ol', {
  marginTop: 0,
  marginBottom: vars.space[8],
  paddingInlineStart: vars.space[6],
  lineHeight: vars.lineHeight.relaxed,
  maxWidth: '85ch',
});

globalStyle('main li + li', {
  marginTop: vars.space[2],
});

globalStyle('main blockquote', {
  marginInline: 0,
  marginBlock: vars.space[6],
  paddingInlineStart: vars.space[4],
  paddingBlock: vars.space[2],
  borderInlineStart: `4px solid ${vars.color.accent}`,
  color: vars.color.textMuted,
  fontStyle: 'italic',
  maxWidth: '75ch',
});

globalStyle('main hr', {
  border: 0,
  borderTop: `1px solid ${vars.color.borderMuted}`,
  marginBlock: vars.space[8],
});

globalStyle('main code', {
  fontFamily:
    vars.font.mono ?? 'ui-monospace, SFMono-Regular, Menlo, monospace',
  fontSize: '0.9em',
  backgroundColor: vars.color.bgSurface,
  paddingInline: '0.35em',
  paddingBlock: '0.15em',
  borderRadius: vars.radius.sm,
});

globalStyle('main pre', {
  backgroundColor: vars.color.bgSurface,
  padding: vars.space[4],
  borderRadius: vars.radius.md,
  overflowX: 'auto',
  marginBlock: vars.space[6],
});

globalStyle('main pre code', {
  backgroundColor: 'transparent',
  padding: 0,
  fontSize: vars.fontSize.sm,
});

// ================ A11y general preferences ================
/**
 * Reduced motion preferences (WCAG 2.1 Success Criterion 2.3.3)
 *
 * Disable transitions and animations when the user prefers reduced motion
 */
globalStyle('*, *::before, *::after', {
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      animationDuration: '0.001ms !important',
      animationIterationCount: '1 !important',
      transitionDuration: '0.001ms !important',
    },
  },
});

globalStyle('html', {
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      scrollBehavior: 'auto',
    },
  },
});

// Strengthen borders, underlines, and focus outlines when user requests higher contrast
globalStyle(':root', {
  '@media': {
    '(prefers-contrast: more)': {
      vars: {
        [vars.color.borderMuted]: vars.color.border,
        [vars.color.textMuted]: vars.color.textPrimary,
      },
    },
  },
});

globalStyle('a', {
  '@media': {
    '(prefers-contrast: more)': {
      textDecorationThickness: '2px',
    },
  },
});

globalStyle(':focus-visible', {
  '@media': {
    '(prefers-contrast: more)': {
      outlineWidth: '4px',
      outlineOffset: '3px',
    },
  },
});

// Ensure elevated overlays/menus stay 100% opaque when user prefers reduced transparency
globalStyle('[data-surface-elevated]', {
  '@media': {
    '(prefers-reduced-transparency: reduce)': {
      backgroundColor: vars.color.bgSurface,
      backdropFilter: 'none',
    },
  },
});

/**
 * Windows High Contrast Mode / Forced Colors (WCAG 1.4.11 Non-text Contrast)
 *
 * We are adopting the browser defined default colors here to respect users' preference.
 */
globalStyle(':focus-visible', {
  '@media': {
    '(forced-colors: active)': {
      outline: '3px solid Highlight',
      outlineOffset: '3px',
    },
  },
});

globalStyle('button, [role="button"], [data-surface-elevated]', {
  '@media': {
    '(forced-colors: active)': {
      border: '1px solid ButtonBorder',
    },
  },
});

// ================ i18n adjustments ================
// Give dense Chinese (CJK) characters extra vertical breathing room
globalStyle(':lang(zh)', {
  lineHeight: 1.7,
  wordBreak: 'normal',
});

// Do not artificially slant ZH characters
globalStyle(':lang(zh) em, :lang(zh) i, :lang(zh) blockquote', {
  fontStyle: 'normal',
});

globalStyle(':lang(zh) em, :lang(zh) i', {
  fontWeight: 600,
});

// Prevent Arabic ascenders/diacritics from clipping on tight line-heights
globalStyle(':lang(ar)', {
  lineHeight: 1.65,
});

// Appends a directional arrow after any link with `data-arrow`
globalStyle('a[data-arrow]::after', {
  content: '" →"',
  display: 'inline-block',
  marginInlineStart: '0.25em',
});

// Automatically points left in Arabic / RTL layouts
globalStyle('[dir="rtl"] a[data-arrow]::after', {
  content: '" ←"',
});

import './print.css';
