import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { sitemapUrls, makeUrlsetXml } from './generate-sitemap';
import { LEGACY_SECTIONS } from '../src/config/cardFirstSite';
import { LOCALIZED_PAGES } from '../src/lib/localizedPageSEO';

test('Sitemap lists only Home, Digital Cards, About and Contact in six languages', () => {
  assert.deepEqual(LOCALIZED_PAGES.map((p) => p.path), ['/', '/digital-cards', '/about', '/contact']);
  assert.equal(sitemapUrls().length, 24);
});

test('No retired section appears in the sitemap', () => {
  for (const url of sitemapUrls()) for (const section of LEGACY_SECTIONS) assert.ok(!url.includes(`/${section}`), url);
});

test('Solutions, projects, videos and ecosystem are retired', () => {
  for (const section of ['solutions', 'projects', 'videos', 'ecosystem']) assert.ok((LEGACY_SECTIONS as readonly string[]).includes(section));
});

test('No page title, description or sitemap entry mentions digital employees', () => {
  const text = JSON.stringify(LOCALIZED_PAGES) + makeUrlsetXml();
  assert.ok(!/digital employee|empleados? digital|employés? numérique|digitalangestellte|digitale[rn]? mitarbeiter|funcionários? digita|empleats? digital/i.test(text));
});
