import { pages } from './pages.generated';

export const SLUG_MAP = {
  '': '',
  'copy-of-contact': 'copy-of-contact',
};

export function toHash(href) {
  if (!href) return '#/';
  if (href.startsWith('#')) return href;
  const m = href.match(/^https?:\/\/(?:www\.)?fostersquad\.org(?:\/([^?#]*))?/i);
  if (!m) return href;
  const path = (m[1] || '').replace(/^\/+|\/+$/g, '');
  if (!path) return '#/';
  const seg = path.split('/')[0];
  return pages[seg] ? '#/' + seg : href;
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
