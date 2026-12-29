const files = import.meta.glob('./posts/*.json', { eager: true, import: 'default' });
export interface Term { slug: string; name: string }
export interface Page { slug: string; type: string; title: string; date: string; publishedAt: string; updated: string; body: string; image: string | null; ogImage?: string; categories: Term[]; tags: Term[] }
export const pages = Object.values(files) as Page[];
export const posts = pages.filter(p => p.type === 'post').sort((a,b) => b.publishedAt.localeCompare(a.publishedAt));
export function terms(kind: 'categories' | 'tags') {
  const map = new Map<string, Term>();
  for (const post of posts) for (const item of post[kind]) map.set(item.slug, item);
  return [...map.values()].sort((a,b) => a.name.localeCompare(b.name, 'ja'));
}
