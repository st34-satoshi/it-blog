import { pages, terms } from '../data/content';
import { origin } from '../lib/site';
export function GET() {
  const paths = ['/', ...pages.map(page => `/${page.slug}/`), ...terms('categories').map(term => `/category/${term.slug}/`), ...terms('tags').map(term => `/tag/${term.slug}/`)];
  const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
  const entries = paths.map(path => `<url><loc>${escape(origin + encodeURI(path))}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
