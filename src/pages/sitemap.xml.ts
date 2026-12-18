import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { BASE } from '../config';

const ORIGIN = 'https://c6thunder.github.io';

export const GET: APIRoute = async () => {
  const posts = await getCollection('posts');
  const abs = (path: string) => `${ORIGIN}${BASE}${path}`;

  const urls: Array<{ loc: string; lastmod?: string }> = [
    { loc: abs('') },
    { loc: abs('notes/') },
    { loc: abs('write/') },
    { loc: abs('about/') },
    ...posts.map((post) => ({
      loc: abs(`note/${post.id}/`),
      lastmod: post.data.date.toISOString().slice(0, 10)
    }))
  ];

  const body = urls
    .map((item) => {
      const lastmod = item.lastmod ? `\n    <lastmod>${item.lastmod}</lastmod>` : '';
      return `  <url>\n    <loc>${item.loc}</loc>${lastmod}\n  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
};
