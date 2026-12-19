// Single source for facts shown across the site. Prices confirmed final (Dec 2026).

export const site = {
  author: 'Canek Acosta',
  title: 'Discovering Wonder',
  genre: 'Archaeological adventure',
  values: 'Hope, integrity, values.',
  license: 'CC BY-NC-ND',
  // TODO: set to the newsletter provider's subscribe endpoint (Buttondown or Kit).
  newsletterAction: '',
};

export const nav = [
  { label: 'Read Free', href: '/read' },
  { label: 'Buy', href: '/read#signed' },
  { label: 'License', href: '/license' },
  { label: 'Ledger', href: '/ledger' },
  { label: 'About', href: '/about' },
  { label: 'Newsletter', href: '/#newsletter' },
];

export const editions = [
  { label: 'Free digital', price: '$0', lines: ['EPUB + PDF', 'Share verbatim'] },
  { label: 'Paperback', price: '$24.99', lines: ['Signed $34.99', 'Direct + retail'] },
  { label: 'Hardcover', price: '$39.99', lines: ['Signed $49.99', 'Gift edition'] },
];

export const pledge =
  'No personal profit beyond per-copy print, shipping, and fees — at least the first year. 100% beyond per-copy costs through GlobalGiving to children’s literacy in rural Peru.';
