import {
  createGlobalTheme,
  createGlobalThemeContract,
} from '@vanilla-extract/css';
import { siteDarkColors, siteLightColors } from './colors';

export const vars = createGlobalThemeContract(
  {
    color: {
      bgCanvas: 'color-bg-canvas',
      bgSurface: 'color-bg-surface',
      bgSurfaceHover: 'color-bg-surface-hover',
      textPrimary: 'color-text-primary',
      textMuted: 'color-text-muted',
      border: 'color-border',
      borderMuted: 'color-border-muted',
      accent: 'color-accent',
      accentHover: 'color-accent-hover',
      accentText: 'color-accent-text',
      focusRing: 'color-focus-ring',
      logoOutline: 'color-logo-outline',
    },
    font: {
      body: 'font-body',
      heading: 'font-heading',
      mono: 'font-mono',
    },
    fontSize: {
      xs: 'font-size-xs',
      sm: 'font-size-sm',
      base: 'font-size-base',
      lg: 'font-size-lg',
      xl: 'font-size-xl',
      '2xl': 'font-size-2xl',
      '3xl': 'font-size-3xl',
    },
    lineHeight: {
      tight: 'line-height-tight',
      normal: 'line-height-normal',
      relaxed: 'line-height-relaxed',
    },
    space: {
      1: 'space-1',
      2: 'space-2',
      3: 'space-3',
      4: 'space-4',
      6: 'space-6',
      8: 'space-8',
      12: 'space-12',
      16: 'space-16',
    },
    radius: {
      sm: 'radius-sm',
      md: 'radius-md',
      lg: 'radius-lg',
      full: 'radius-full',
    },
    shadow: {
      sm: 'shadow-sm',
      md: 'shadow-md',
      lg: 'shadow-lg',
    },
    layout: {
      maxWidth: 'layout-max-width',
    },
  },
  (value) => `cl-${value}`,
);

const sharedScale = {
  font: {
    body: 'system-ui, sans-serif',
    heading: 'system-ui, sans-serif',
    mono: 'ui-monospace, monospace',
  },
  // Fluid `clamp()` sizes in `rem` scale across viewports and respects browser zoom
  fontSize: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: 'clamp(1.25rem, 1.15rem + 0.5vw, 1.5rem)',
    '2xl': 'clamp(1.5rem, 1.35rem + 0.75vw, 2rem)',
    '3xl': 'clamp(2rem, 1.75rem + 1.25vw, 2.75rem)',
  },
  lineHeight: {
    tight: '1.2',
    normal: '1.5',
    relaxed: '1.65',
  },
  space: {
    1: '0.25rem', // 4px
    2: '0.5rem', // 8px
    3: '0.75rem', // 12px
    4: '1rem', // 16px
    6: '1.5rem', // 24px
    8: '2rem', // 32px
    12: '3rem', // 48px
    16: '4rem', // 64px
  },
  radius: {
    sm: '0.375rem',
    md: '0.5rem',
    lg: '0.875rem',
    full: '9999px',
  },
  layout: {
    maxWidth: '68rem',
  },
};

createGlobalTheme(':root[data-theme="light"]', vars, {
  ...sharedScale,
  color: siteLightColors,
  shadow: {
    sm: '0 1px 2px rgba(28, 25, 23, 0.06)',
    md: '0 4px 12px rgba(28, 25, 23, 0.08)',
    lg: '0 12px 28px rgba(28, 25, 23, 0.12)',
  },
});

createGlobalTheme(':root[data-theme="dark"]', vars, {
  ...sharedScale,
  color: siteDarkColors,
  shadow: {
    sm: '0 1px 2px rgba(0, 0, 0, 0.35)',
    md: '0 4px 14px rgba(0, 0, 0, 0.45)',
    lg: '0 12px 32px rgba(0, 0, 0, 0.6)',
  },
});
