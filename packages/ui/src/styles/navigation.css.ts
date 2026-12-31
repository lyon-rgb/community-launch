import { style } from '@vanilla-extract/css';
import { vars } from '../tokens.css';
import * as button from './button.css';

export const header = style({
  borderBottom: `1px solid ${vars.color.border}`,
  backgroundColor: vars.color.bgSurface,
});

export const headerInner = style({
  maxWidth: vars.layout.maxWidth,
  marginInline: 'auto',
  paddingInline: vars.space[4],
  paddingBlock: vars.space[3],
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: vars.space[4],
});

export const logoLink = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: vars.space[2],
  color: vars.color.textPrimary,
  fontWeight: 700,
  fontSize: vars.fontSize.lg,
  textDecoration: 'none',
  selectors: {
    '&:hover': {
      color: vars.color.accent,
    },
  },
});

export const navList = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: `${vars.space[2]} ${vars.space[4]}`,
  listStyle: 'none',
  margin: 0,
  padding: 0,
});

export const navLink = style({
  display: 'inline-block',
  paddingBlock: vars.space[1],
  color: vars.color.textMuted,
  fontWeight: 500,
  textDecoration: 'none',
  selectors: {
    '&:hover': {
      color: vars.color.textPrimary,
    },
    '&[aria-current="page"]': {
      color: vars.color.accent,
      fontWeight: 600,
      textDecoration: 'underline',
      textUnderlineOffset: '0.35em',
    },
  },
});

export const actions = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.space[2],
});

export const langDetails = style({
  position: 'relative',
});

export const langSummary = style([
  button.base,
  button.variant.secondary,
  button.size.sm,
  {
    listStyle: 'none',
    selectors: {
      // hides the default disclosure triangle in <summary> element
      '&::-webkit-details-marker': {
        display: 'none',
      },
    },
  },
]);

export const langMenu = style({
  position: 'absolute',
  right: 0,
  marginTop: vars.space[2],
  minWidth: '8rem',
  padding: vars.space[1],
  listStyle: 'none',
  backgroundColor: vars.color.bgSurface,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
  boxShadow: vars.shadow.md,
  zIndex: 10,
});

export const langItem = style({
  display: 'block',
  padding: `${vars.space[2]} ${vars.space[3]}`,
  borderRadius: vars.radius.sm,
  color: vars.color.textPrimary,
  fontSize: vars.fontSize.sm,
  textDecoration: 'none',
  selectors: {
    '&:hover': {
      backgroundColor: vars.color.bgSurfaceHover,
      color: vars.color.textPrimary,
    },
  },
});

export const footer = style({
  borderTop: `1px solid ${vars.color.border}`,
  backgroundColor: vars.color.bgSurface,
  marginTop: vars.space[12],
});

export const footerInner = style({
  maxWidth: vars.layout.maxWidth,
  marginInline: 'auto',
  paddingInline: vars.space[4],
  paddingBlock: vars.space[8],
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(14rem, 1fr))',
  gap: vars.space[8],
});

export const footerList = style({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space[2],
});

export const footerBottom = style({
  maxWidth: vars.layout.maxWidth,
  marginInline: 'auto',
  paddingInline: vars.space[4],
  paddingBlock: vars.space[4],
  borderTop: `1px solid ${vars.color.border}`,
  color: vars.color.textMuted,
  fontSize: vars.fontSize.sm,
});

export const skipLink = style({
  position: 'absolute',
  insetInlineStart: '-9999px',
  top: vars.space[2],
  zIndex: 50,
  padding: `${vars.space[2]} ${vars.space[4]}`,
  borderRadius: vars.radius.md,
  backgroundColor: vars.color.accent,
  color: vars.color.accentText,
  fontWeight: 600,
  textDecoration: 'none',
  selectors: {
    '&:focus-visible': {
      left: vars.space[4],
      color: vars.color.accentText,
    },
  },
});
