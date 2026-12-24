/** Raw color swatches (primitives) shared across themes. */
const palette = {
  brandPurple: '#9900f6',
  brandPurpleDark: '#7e00cc',
  brandPurpleLight: '#c084fc',
  brandPurpleLighter: '#d8b4fe',

  neutral50: '#fafaf9',
  neutral100: '#f5f5f4',
  neutral200: '#e7e5e4',
  neutral400: '#a8a29e',
  neutral600: '#57534e',
  neutral750: '#2e2c2a',
  neutral800: '#292725',
  neutral850: '#1c1b1a',
  neutral900: '#1c1917',
  neutral950: '#121211',

  white: '#ffffff',
  focusBlueLight: '#0284c7',
  focusBlueDark: '#38bdf8',
} as const;

/** Functional color roles mapped for Light Mode. */
export const siteLightColors = {
  bgCanvas: palette.neutral50,
  bgSurface: palette.white,
  bgSurfaceHover: palette.neutral100,
  textPrimary: palette.neutral900,
  textMuted: palette.neutral600,
  border: palette.neutral200,
  borderMuted: palette.neutral100,
  accent: palette.brandPurple,
  accentHover: palette.brandPurpleDark,
  accentText: palette.white,
  focusRing: palette.focusBlueLight,
  logoOutline: palette.white,
} as const;

/** Complete color contract derived from the light theme shape. */
export type ColorTheme = Record<keyof typeof siteLightColors, string>;

/** Functional color roles mapped for Dark Mode. */
export const siteDarkColors: ColorTheme = {
  bgCanvas: palette.neutral950,
  bgSurface: palette.neutral850,
  bgSurfaceHover: palette.neutral800,
  textPrimary: palette.neutral100,
  textMuted: palette.neutral400,
  border: palette.neutral750,
  borderMuted: palette.neutral800,
  accent: palette.brandPurpleLight,
  accentHover: palette.brandPurpleLighter,
  accentText: palette.neutral950,
  focusRing: palette.focusBlueDark,
  logoOutline: palette.white,
};
