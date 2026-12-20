import { style } from '@vanilla-extract/css';
import { vars } from '../tokens.css';
import * as button from './button.css';

export const toggleButton = style([
  button.base,
  button.variant.secondary,
  button.size.sm,
]);

export const option = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: vars.space[2],
  selectors: {
    ':root[data-theme="light"] &[data-theme-label="dark"]': {
      display: 'none',
    },
    ':root[data-theme="dark"] &[data-theme-label="light"]': {
      display: 'none',
    },
  },
});
