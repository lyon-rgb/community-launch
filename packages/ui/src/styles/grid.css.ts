import { style } from '@vanilla-extract/css';
import { vars } from '../tokens.css';

export const threeCol = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: vars.space[6],
  '@media': {
    'screen and (max-width: 900px)': {
      gridTemplateColumns: '1fr',
      gap: vars.space[4],
    },
    print: {
      gridTemplateColumns: '1fr',
      gap: vars.space[3],
    },
  },
});

export const twoCol = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: vars.space[6],
  '@media': {
    'screen and (max-width: 768px)': {
      gridTemplateColumns: '1fr',
      gap: vars.space[4],
    },
  },
});
