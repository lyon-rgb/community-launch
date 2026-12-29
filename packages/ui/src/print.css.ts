import { globalStyle } from '@vanilla-extract/css';

// Compact page margins
globalStyle('@page', {
  margin: '0.35in',
});

// Hide site header, nav, footer, button groups, images
globalStyle('body > header, nav, footer, main img, [data-print-hide]', {
  '@media': {
    print: {
      display: 'none !important',
    },
  },
});

// High-contrast ink on white paper, smaller text
globalStyle('html, body', {
  '@media': {
    print: {
      fontSize: '9.5pt !important',
      lineHeight: 1.35,
      background: '#ffffff !important',
      color: '#111111 !important',
    },
  },
});

globalStyle('body', {
  '@media': {
    print: {
      fontSize: '1rem !important',
      lineHeight: 1.35,
    },
  },
});

globalStyle('p, li', {
  '@media': {
    print: {
      fontSize: '9.5pt !important',
    },
  },
});

globalStyle('main h1', {
  '@media': {
    print: {
      fontSize: '15pt !important',
      marginBottom: '6pt !important',
    },
  },
});

globalStyle('main h2', {
  '@media': {
    print: {
      fontSize: '12pt !important',
      marginTop: '10pt !important',
      marginBottom: '4pt !important',
    },
  },
});

globalStyle('main h3', {
  '@media': {
    print: {
      fontSize: '10.5pt !important',
      marginTop: '6pt !important',
      marginBottom: '3pt !important',
    },
  },
});

// Prevent headings from sitting alone at the bottom of a page without its content
globalStyle('h1, h2, h3', {
  '@media': {
    print: {
      breakAfter: 'avoid',
      pageBreakAfter: 'avoid',
    },
  },
});

// Do not print extra blank pages
globalStyle('html, body, main', {
  '@media': {
    print: {
      minHeight: 'auto !important',
      height: 'auto !important',
      paddingBottom: '0 !important',
      marginBottom: '0 !important',
    },
  },
});

// Strip bottom margin from the last visible block (even when <ActionGroup> is the hidden :last-child)
globalStyle('main > :last-child, main > :nth-last-child(2)', {
  '@media': {
    print: {
      marginBottom: '0 !important',
    },
  },
});
