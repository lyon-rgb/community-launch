import { vars } from '@community-launch/ui';
import { style } from '@vanilla-extract/css';

export const heroGrid = style({
  display: 'grid',
  gridTemplateColumns: '1.1fr 1fr',
  gap: vars.space[12],
  alignItems: 'center',
  marginBottom: vars.space[16],
  '@media': {
    'screen and (max-width: 900px)': {
      gridTemplateColumns: '1fr',
      gap: vars.space[8],
      marginBottom: vars.space[12],
    },
    print: {
      gridTemplateColumns: '1fr',
      gap: vars.space[3],
    },
  },
});

export const heroImage = style({
  display: 'block',
  width: '100%',
  height: 'auto',
  borderRadius: vars.radius.lg,
  objectFit: 'cover',
  boxShadow: vars.shadow.md,
});

export const heroActions = style({
  marginTop: vars.space[6],
});
