// Runs before `vite dev` and `vite build` (predev/prebuild hooks).
// Generates the per-language sitemap with hreflang cross-links from the same
// page list the prerender uses, so the sitemap can never list a retired page.

import { writeFileSync, mkdirSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { LOCALIZED_PAGES } from '../src/lib/localizedPageSEO';

const BASE_URL = 'https://www.ovelainteractive.com';
const LANGS = ['en', 'es', 'fr', 'de', 'pt', 'ca'] as const;
const PRIORITY: Record<string, string> = { '/': '1.0', '/digital-cards': '0.95' };

function buildUrl(lang: string, path: string): string {
  const prefix = lang === 'en' ? '' : `/${lang}`;
  const cleanPath = path === '/' ? '' : path;
  return `${BASE_URL}${prefix}${cleanPath || (prefix ? '' : '/')}`;
}

export const sitemapUrls = () => LOCALIZED_PAGES.flatMap((page) => LANGS.map((lang) => buildUrl(lang, page.path)));

export function makeUrlsetXml(): string {
  const urls = LOCALIZED_PAGES.flatMap((page) => LANGS.map((lang) => [
    '  <url>',
    `    <loc>${buildUrl(lang, page.path)}</loc>`,
    `    <changefreq>${page.path === '/' ? 'weekly' : 'monthly'}</changefreq>`,
    `    <priority>${PRIORITY[page.path] ?? '0.8'}</priority>`,
    ...LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${buildUrl(l, page.path)}" />`),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${buildUrl('en', page.path)}" />`,
    '  </url>',
  ].join('\n')));
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>',
  ].join('\n');
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const out = resolve('public/sitemap.xml');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, makeUrlsetXml());
  console.log(`sitemap.xml written (${sitemapUrls().length} URLs)`);
}
