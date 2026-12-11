import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';

function esc(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export const GET: APIRoute = async () => {
  const articles = (await getCollection('articles')).sort((a, b) =>
    b.data.updatedDate.localeCompare(a.data.updatedDate)
  );

  const itemsXml = articles
    .map(
      (a) => `    <item>
      <title>${esc(a.data.title)}</title>
      <link>${SITE.url}/articles/${a.data.slug}/</link>
      <guid>${SITE.url}/articles/${a.data.slug}/</guid>
      <description>${esc(a.data.description)}</description>
      <category>${esc(a.data.category)}</category>
      <pubDate>${new Date(`${a.data.pubDate}T08:00:00Z`).toUTCString()}</pubDate>
    </item>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(SITE.brandFull)}</title>
    <link>${SITE.url}/</link>
    <description>${esc(SITE.description)}</description>
    <language>zh-CN</language>
    <atom:link href="${SITE.url}/rss.xml" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
};
