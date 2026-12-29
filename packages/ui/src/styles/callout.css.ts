import { globalStyle, style } from '@vanilla-extract/css';
import { vars } from '../tokens.css';

export const base = style({
  padding: `${vars.space[6]} ${vars.space[8]}`,
  borderRadius: vars.radius.lg,
  border: `1px solid ${vars.color.border}`,
  borderInlineStart: `4px solid ${vars.color.accent}`,
  backgroundColor: vars.color.bgSurface,
  boxShadow: vars.shadow.sm,
  '@media': {
    'screen and (max-width: 600px)': {
      padding: vars.space[6],
    },
    print: {
      breakInside: 'avoid',
      pageBreakInside: 'avoid',
      boxShadow: 'none',
    },
  },
});

globalStyle(
  `${base} p:last-child, ${base} ul:last-child, ${base} ol:last-child`,
  {
    marginBottom: 0,
  },
);
