import { style } from '@vanilla-extract/css';
import { vars } from '../tokens.css';

export const logo = style({
  borderRadius: '9999px',
  selectors: {
    'html[data-theme="dark"] &': {
      backgroundColor: vars.color.logoOutline,
    },
  },
});
