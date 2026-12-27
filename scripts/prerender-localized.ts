/**
 * Post-build prerender for translated static pages.
 *
 * Why: the app is a client-side React SPA, so /pt/about, /fr/contact, etc.
 * all ship the same English HTML on first paint. Google sees duplicate
 * content across languages and collapses them onto the English canonical
 * ("Alternate page with proper canonical tag" in GSC). This script writes
 * per-language static HTML files into dist/{lang}/{path}/index.html with:
 *   - <html lang="xx">
 *   - localized <title> and <meta name="description">
 *   - self-referencing <link rel="canonical">
 *   - hreflang alternates for all supported languages
 *   - localized og:title / og:description / og:locale / og:url
 *   - a translated <h1> + <p> snippet inside #root so the initial HTML
 *     is genuinely unique per language (replaced on hydration via createRoot)
 *
 * Vercel serves filesystem matches before applying the SPA rewrite, so
 * these files take precedence automatically. No vercel.json change needed.
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { resolve, dirname } from 'path';

const DIST = resolve('dist');
const SRC_HTML = resolve(DIST, 'index.html');
const BASE_URL = 'https://www.ovelainteractive.com';

const LANGS = ['es', 'fr', 'de', 'pt', 'ca'] as const;
const ALL_LANGS = ['en', ...LANGS] as const;
type Lang = typeof LANGS[number];

import { LOCALIZED_PAGES } from '../src/lib/localizedPageSEO';
import { cardShowcaseCopy, withTeamPrices } from '../src/config/cardShowcaseCopy';
import { DIGITAL_CARD_DEMO_URL } from '../src/config/digitalCards';

const LOCALE_MAP: Record<string, string> = {
  en: 'en_US', es: 'es_ES', fr: 'fr_FR', de: 'de_DE', pt: 'pt_BR', ca: 'ca_ES',
};

interface PageContent {
  title: string;
  description: string;
  h1: string;
  intro: string;
}

// Single source of truth — shared with runtime useSEO / SEO component so
// crawlers see the same localized head after hydration as before.
const PAGES = LOCALIZED_PAGES;


function buildUrl(lang: 'en' | Lang, path: string): string {
  const prefix = lang === 'en' ? '' : `/${lang}`;
  return `${BASE_URL}${prefix}${path === '/' ? (prefix ? '' : '/') : path}`;
}

function escapeHtml(s: string): string {
  return s.replace(/[<>&"']/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;' }[c] as string));
}

// Readers that do not run scripts (AI assistants, link previewers, some
// crawlers) only get this static text, so the card pages carry the same
// demo, Team, Smart Update and FAQ copy visitors see, from the same config.
function showcaseHtml(lang: 'en' | Lang): string {
  const c = cardShowcaseCopy[lang];
  const e = (t: string) => escapeHtml(withTeamPrices(t));
  const list = (items: string[]) => `<ul>${items.map((i) => `<li>${e(i)}</li>`).join('')}</ul>`;
  return [
    `<p><a href="${escapeHtml(DIGITAL_CARD_DEMO_URL)}">${e(c.openLive)}</a></p>`,
    list(c.trust),
    `<h2>${e(c.su.title)}</h2><p>${e(c.su.text)}</p>`,
    list(c.su.points),
    `<h2>${e(c.team.name)}</h2><p>${e(c.team.price)}. ${e(c.team.text)}</p>`,
    list(c.team.features),
    `<h2>${e(c.faqTitle)}</h2>`,
    ...c.faq.map((f) => `<h3>${e(f.q)}</h3><p>${e(f.a)}</p>`),
  ].join('');
}

function patchHtml(html: string, lang: 'en' | Lang, path: string, c: PageContent): string {
  const canonical = buildUrl(lang, path);
  const safeTitle = escapeHtml(c.title);
  const safeDesc = escapeHtml(c.description);
  const safeH1 = escapeHtml(c.h1);
  const safeIntro = escapeHtml(c.intro);

  // 1) <html lang>
  let out = html.replace(/<html\s+lang="[^"]*"/i, `<html lang="${lang}"`);

  // 2) <title>
  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);

  // 3) <meta name="description">
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${safeDesc}" />`,
  );

  // 4) og: tags
  out = out.replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${safeTitle}" />`);
  out = out.replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:description" content="${safeDesc}" />`);
  out = out.replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:url" content="${canonical}" />`);
  out = out.replace(/<meta\s+property="og:locale"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:locale" content="${LOCALE_MAP[lang]}" />`);

  // 5) twitter: tags
  out = out.replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:title" content="${safeTitle}" />`);
  out = out.replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:description" content="${safeDesc}" />`);

  // 6) canonical + hreflang block — injected just before </head>
  const alternates = ALL_LANGS.map(
    (l) => `    <link rel="alternate" hreflang="${l}" href="${buildUrl(l, path)}" />`,
  ).join('\n');
  out = out.replace(/<link\s+rel="canonical"[^>]*>/gi, '').replace(/<link\s+rel="alternate"[^>]*hreflang[^>]*>/gi, '');
  const seoBlock = [
    `    <link rel="canonical" href="${canonical}" />`,
    alternates,
    `    <link rel="alternate" hreflang="x-default" href="${buildUrl('en', path)}" />`,
  ].join('\n');
  out = out.replace(/<\/head>/i, `${seoBlock}\n  </head>`);

  // 7) Inject translated content inside #root so crawlers see unique
  //    text per language before React hydrates. createRoot wipes this
  //    on mount — no hydration mismatch warning (we use createRoot,
  //    not hydrateRoot, in src/main.tsx).
  const snippet = `<div data-prerender="${lang}"><h1>${safeH1}</h1><p>${safeIntro}</p>${path === '/' || path === '/digital-cards' ? showcaseHtml(lang) : ''}</div>`;
  out = out.replace(/<div id="root">\s*<\/div>/, `<div id="root">${snippet}</div>`);

  return out;
}

function main() {
  if (!existsSync(SRC_HTML)) {
    console.warn(`[prerender] dist/index.html not found — skipping. Run vite build first.`);
    return;
  }
  const baseHtml = readFileSync(SRC_HTML, 'utf-8');
  let count = 0;

  for (const page of PAGES) {
    for (const lang of ALL_LANGS) {
      const content = page.byLang[lang];
      if (!content) continue;
      const html = patchHtml(baseHtml, lang, page.path, content);
      const prefix = lang === 'en' ? '' : lang;
      const relativePath = [prefix, page.path.replace(/^\/+|\/+$/g, ''), 'index.html'].filter(Boolean).join('/');
      const outPath = resolve(DIST, relativePath);
      mkdirSync(dirname(outPath), { recursive: true });
      writeFileSync(outPath, html);
      count++;
    }
  }

  // Real "not found" answer for unknown addresses: the host serves this file
  // with a 404 status, so they stop counting as copies of the homepage.
  const notFound = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, '<title>Page Not Found | Ovela Interactive</title>')
    .replace(/<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i, '<meta name="robots" content="noindex, follow" />')
    .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, '')
    .replace(/<link\s+rel="alternate"[^>]*hreflang[^>]*>\s*/gi, '');
  writeFileSync(resolve(DIST, '404.html'), notFound);

  console.log(`[prerender] wrote ${count} localized HTML files`);
}

main();
