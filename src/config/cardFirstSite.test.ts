import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { cardComparisonPath, cardDemoPath, cardFirstCopy, IIPE_PARTNER_URL } from './cardFirstSite';
test('Homepage card action opens Basic/Pro comparison rather than an enquiry', () => assert.equal(cardComparisonPath(), '/digital-cards#plans'));
test('Localized comparison preserves the visitor language', () => assert.equal(cardComparisonPath('/es'), '/es/digital-cards#plans'));
test('IIPE partner links to its independent domain', () => assert.equal(IIPE_PARTNER_URL, 'https://iipe.exchange/'));

test('View Live Demo jumps to the demo screenshots on the Digital Cards page', () => { assert.equal(cardDemoPath('/fr'), '/fr/digital-cards#demo'); assert.equal(cardFirstCopy.en.demo, 'View Live Demo'); });
test('IIPE is credited as an independent platform created by Ovela', () => assert.equal(cardFirstCopy.en.built, 'An independent platform. Created by Ovela.'));
