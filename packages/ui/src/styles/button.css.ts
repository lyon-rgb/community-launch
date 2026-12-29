import { globalStyle, style, styleVariants } from '@vanilla-extract/css';
import { vars } from '../tokens.css';

export const base = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: vars.space[2],
  borderRadius: vars.radius.md,
  border: '1px solid transparent',
  fontWeight: 500,
  lineHeight: vars.lineHeight.tight,
  textDecoration: 'none',
  cursor: 'pointer',
  transition:
    'background-color 150ms ease, border-color 150ms ease, color 150ms ease',
  selectors: {
    '&:disabled': {
      opacity: 0.55,
      cursor: 'not-allowed',
    },
  },
});

export const variant = styleVariants({
  primary: {
    backgroundColor: vars.color.accent,
    color: vars.color.accentText,
    boxShadow: vars.shadow.sm,
    selectors: {
      '&:hover:not(:disabled)': {
        backgroundColor: vars.color.accentHover,
      },
    },
  },
  secondary: {
    backgroundColor: vars.color.bgSurface,
    color: vars.color.textPrimary,
    borderColor: vars.color.border,
    boxShadow: vars.shadow.sm,
    selectors: {
      '&:hover:not(:disabled)': {
        backgroundColor: vars.color.bgSurfaceHover,
      },
    },
  },
  ghost: {
    backgroundColor: 'transparent',
    color: vars.color.textPrimary,
    selectors: {
      '&:hover:not(:disabled)': {
        backgroundColor: vars.color.bgSurfaceHover,
      },
    },
  },
});

export const size = styleVariants({
  sm: {
    padding: `${vars.space[2]} ${vars.space[3]}`,
    fontSize: vars.fontSize.sm,
  },
  md: {
    padding: `${vars.space[3]} ${vars.space[4]}`,
    fontSize: vars.fontSize.base,
  },
});

export const group = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: vars.space[4],
  '@media': {
    'screen and (max-width: 540px)': {
      flexDirection: 'column',
    },
    print: {
      display: 'none',
    },
  },
});

// Mobile stacks cleanly in a full-width column
globalStyle(`${group} > a, ${group} > button`, {
  '@media': {
    'screen and (max-width: 540px)': {
      width: '100%',
    },
  },
});

// Ensure global `a:hover` never overrides primary button text contrast
globalStyle(`a.${variant.primary}:hover`, {
  color: vars.color.accentText,
});
