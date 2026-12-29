import { globalStyle, style } from '@vanilla-extract/css';
import { vars } from '../tokens.css';

export const base = style({
  display: 'flow-root',
  padding: vars.space[6],
  borderRadius: vars.radius.lg,
  border: `1px solid ${vars.color.border}`,
  backgroundColor: vars.color.bgSurface,
  boxShadow: vars.shadow.sm,
  '@media': {
    print: {
      padding: '0.6rem 0.75rem',
      boxShadow: 'none',
      breakInside: 'avoid',
      pageBreakInside: 'avoid',
    },
  },
});

export const feature = style([
  base,
  {
    display: 'flex',
    flexDirection: 'column',
  },
]);

export const media = style({
  display: 'block',
  width: '100%',
  height: 'auto',
  aspectRatio: '16 / 10',
  objectFit: 'cover',
  borderRadius: vars.radius.md,
  marginBottom: vars.space[4],
  '@media': {
    print: {
      display: 'none',
    },
  },
});

export const stepBadge = style({
  float: 'inline-start',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '2rem',
  height: '2rem',
  borderRadius: '9999px',
  backgroundColor: vars.color.accent,
  color: vars.color.bgSurface,
  fontWeight: 700,
  fontSize: vars.fontSize.sm,
  marginInlineEnd: vars.space[3],
  marginBottom: vars.space[1],
});

globalStyle(`${feature} p:last-child`, {
  marginTop: 'auto',
  paddingTop: vars.space[3],
});

export const stat = style([
  base,
  {
    textAlign: 'center',
    padding: vars.space[6],
  },
]);

export const statValue = style({
  display: 'block',
  fontSize: vars.fontSize['2xl'],
  fontWeight: 700,
  color: vars.color.accent,
  lineHeight: vars.lineHeight.tight,
  marginBottom: vars.space[2],
});

globalStyle(
  `${base} p:last-child, ${base} ul:last-child, ${base} ol:last-child`,
  {
    marginBottom: 0,
  },
);
