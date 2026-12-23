import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const HOST = 'airportpro.pro';
const KEY = '7c10a65af4c644eb964f9c4700b01436';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const sitemapPath = resolve('dist/sitemap.xml');
const xml = readFileSync(sitemapPath, 'utf8');
const urlList = [...xml.matchAll(/<loc>(https:\/\/[^<]+)<\/loc>/g)].map((m) => m[1]);

if (urlList.length === 0) {
  console.error('No URLs found in dist/sitemap.xml');
  process.exit(1);
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

console.log(`Submitting ${urlList.length} URLs to IndexNow (${ENDPOINT})...`);
const res = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

const text = await res.text();
console.log(`Status: ${res.status} ${res.statusText}`);
if (text) console.log(`Response: ${text}`);

if (res.status !== 200 && res.status !== 202) {
  process.exit(1);
}
