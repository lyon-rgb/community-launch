import { globalStyle, style } from '@vanilla-extract/css';
import { vars } from '../tokens.css';

export const pageHeader = style({
  marginBottom: vars.space[8],
});

export const section = style({
  marginBottom: vars.space[8],
});

export const sectionLarge = style({
  marginBottom: vars.space[12],
});

export const sectionTop = style({
  marginTop: vars.space[6],
});

export const split = style({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: vars.space[8],
  alignItems: 'center',
  marginBottom: vars.space[12],
  '@media': {
    'screen and (max-width: 850px)': {
      gridTemplateColumns: '1fr',
      gap: vars.space[6],
    },
    print: {
      gridTemplateColumns: '1fr',
      gap: vars.space[3],
      marginBottom: vars.space[4],
    },
  },
});

export const splitReverse = style({});

// Move the first child (the image column) to order: 2 on desktop so it flips cleanly in both LTR and RTL
globalStyle(`${splitReverse} > :first-child`, {
  '@media': {
    'screen and (min-width: 851px)': {
      order: 2,
    },
  },
});

export const splitMedia = style({
  display: 'block',
  width: '100%',
  height: 'auto',
  aspectRatio: '4 / 3',
  objectFit: 'cover',
  borderRadius: vars.radius.lg,
  boxShadow: vars.shadow.md,
});

export const linkRow = style({
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'space-around',
  alignItems: 'center',
  gap: vars.space[3],
  marginTop: vars.space[3],
});
