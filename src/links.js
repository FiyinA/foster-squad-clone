export const SLUG_MAP = {
  '': '',
  'copy-of-contact': 'copy-of-contact',
};

export function toHash(href) {
  if (!href) return '#/';
  if (href.startsWith('#')) return href;
  const base = 'https://www.fostersquad.org';
  if (href === base || href === base + '/') return '#/';
  if (href.startsWith(base)) {
    const p = href.slice(base.length).replace(/^\//, '').split('?')[0].split('#')[0].replace(/\/$/, '');
    return p ? '#/' + p : '#/';
  }
  return href;
}

export const NAV_ITEMS = [
  { label: 'Home', slug: '' },
  { label: 'About', slug: 'about' },
  { label: 'eQuipHub', slug: 'equiphub' },
  { label: 'Operation Santa', slug: 'santa' },
  { label: 'Foster Care Kits', slug: 'foster-care-kits' },
  { label: 'Teen Support', slug: 'general-6' },
  { label: 'Resources', slug: 'resources' },
  { label: 'Support Us', slug: 'support-us' },
  { label: 'More...', slug: 'more' },
];
