import { describe, test } from 'node:test';
import { strict as assert } from 'node:assert';
import { DIGITAL_CARD_PLANS, DIGITAL_CARD_BASIC_UPDATE_KINDS, DIGITAL_CARD_PRO_CAPABILITIES, DIGITAL_CARD_TEAM, DIGITAL_CARD_DEMO_URL, IIPE_CALCULATOR_URL } from './digitalCards';
import { cardShowcaseCopy, withTeamPrices } from './cardShowcaseCopy';
import { digitalCardEnquiryPath, digitalCardEnquirySeed } from './digitalCardEnquiry';

describe('Digital Card prices and update limits', () => {
  test('Basic costs €2 monthly', () => assert.equal(DIGITAL_CARD_PLANS[0].monthlyPrice, 2));
  test('Basic costs €24 yearly', () => assert.equal(DIGITAL_CARD_PLANS[0].yearlyPrice, 24));
  test('Pro costs €3 monthly', () => assert.equal(DIGITAL_CARD_PLANS[1].monthlyPrice, 3));
  test('Pro costs €36 yearly', () => assert.equal(DIGITAL_CARD_PLANS[1].yearlyPrice, 36));
  test('Basic includes one profile update monthly', () => assert.equal(DIGITAL_CARD_PLANS[0].profileUpdatesPerMonth, 1));
  test('Pro includes up to two Smart Updates monthly', () => assert.equal(DIGITAL_CARD_PLANS[1].smartUpdatesPerMonth, 2));
  test('Smart Updates are Pro only', () => assert.equal(DIGITAL_CARD_PLANS[0].smartUpdatesPerMonth, 0));
  test('Basic updates include a message as well as contact information', () => {
    for (const kind of ['name', 'address', 'email', 'telephone', 'message']) assert.ok(DIGITAL_CARD_BASIC_UPDATE_KINDS.some(value => value === kind));
  });
  test('Pro offering includes marketing updates', () => assert.equal(DIGITAL_CARD_PRO_CAPABILITIES.marketingUpdates, true));
  test('Smart Update notices are optional web, email or wallet notifications', () => assert.deepEqual([...DIGITAL_CARD_PRO_CAPABILITIES.optionalNotifications], ['web', 'email', 'wallet']));
  test('Native mobile push alerts are never promised', () => assert.equal(DIGITAL_CARD_PRO_CAPABILITIES.nativePushAlerts, false));
  test('Pro offering includes company analytics', () => assert.equal(DIGITAL_CARD_PRO_CAPABILITIES.companyAnalytics, true));
  test('Basic enquiry opens Isabella with the selected plan', () => {
    assert.equal(digitalCardEnquiryPath('', 'basic'), '/?tool=digital-card&plan=basic');
    assert.equal(digitalCardEnquirySeed('basic').authority_topic, 'digital_card_basic');
  });
  test('Pro enquiry retains the localized prefix and selected plan', () => {
    assert.equal(digitalCardEnquiryPath('/es', 'pro'), '/es?tool=digital-card&plan=pro');
    assert.equal(digitalCardEnquirySeed('pro').authority_topic, 'digital_card_pro');
  });
  test('Team tier starts at 10 cards', () => assert.equal(DIGITAL_CARD_TEAM.minimumCards, 10));
  test('Team tier has centralized updates and a single invoice', () => {
    assert.equal(DIGITAL_CARD_TEAM.centralizedUpdates, true);
    assert.equal(DIGITAL_CARD_TEAM.singleInvoice, true);
  });
  test('Team cards are billed annually at the plan prices with no volume discount', () => {
    assert.equal(DIGITAL_CARD_TEAM.billing, 'annual');
    assert.equal(DIGITAL_CARD_TEAM.volumeDiscount, false);
    assert.equal(withTeamPrices(cardShowcaseCopy.en.team.features[0]), '€24 per card per year, or €36 with Pro and Smart Updates');
  });
  test('Team enquiry opens Isabella with the team context', () => {
    assert.equal(digitalCardEnquiryPath('/fr', 'team'), '/fr?tool=digital-card&plan=team');
    assert.equal(digitalCardEnquirySeed('team').authority_topic, 'digital_card_team');
  });
  test('Demo card link is the public card, without the owner token', () => {
    assert.ok(DIGITAL_CARD_DEMO_URL.startsWith('https://cards.ovelainteractive.com/card/dario-engler'));
    assert.ok(!DIGITAL_CARD_DEMO_URL.includes('owner='));
  });
  test('Smart Update example opens the IIPE property cost calculator', () => assert.equal(IIPE_CALCULATOR_URL, 'https://iipe.exchange/property-cost-calculator'));
});
