import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { BRANDS } from '../data/brands';
import { SITE } from '../data/site';

const STATIC_ROUTES = [
  '/',
  '/airport-ranking-2026-2027/',
  '/stable-airports/',
  '/best-airports/',
  '/value-airports/',
  '/cheap-airports/',
  '/vpn-airports/',
  '/tizi-recommend/',
  '/clash-airports/',
  '/airport-pricing/',
  '/airport-buying-guide/',
  '/airport-lines/',
  '/brands/',
  '/reviews/',
  '/data-methodology/',
  '/risk-watch/',
  '/troubleshooting/',
  '/clients/',
  '/articles/',
  '/faq/',
  '/about/',
  '/privacy/',
  '/terms/',
  '/disclaimer/',
  '/corrections/',
  '/changelog/',
  '/sitemap-html/',
];

export const GET: APIRoute = async () => {
  const articles = await getCollection('articles');

  const urls = [
    ...STATIC_ROUTES.map((p) => ({ loc: `${SITE.url}${p}`, lastmod: SITE.updatedAt })),
    ...BRANDS.map((b) => ({ loc: `${SITE.url}/brands/${b.id}/`, lastmod: SITE.updatedAt })),
    ...articles.map((a) => ({ loc: `${SITE.url}/articles/${a.data.slug}/`, lastmod: a.data.updatedDate })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
