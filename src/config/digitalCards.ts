export const DIGITAL_CARD_PLANS = [
  { id: 'basic', name: 'Ovela Digital Card', monthlyPrice: 2, yearlyPrice: 24, profileUpdatesPerMonth: 1, smartUpdatesPerMonth: 0 },
  { id: 'pro', name: 'Ovela Digital Card Pro', monthlyPrice: 3, yearlyPrice: 36, profileUpdatesPerMonth: 1, smartUpdatesPerMonth: 2 },
] as const;

/** Team / Company tier: the same per-card prices as the plans, billed annually on one invoice, with no volume discount. */
export const DIGITAL_CARD_TEAM = { id: 'team', minimumCards: 10, billing: 'annual', volumeDiscount: false, centralizedUpdates: true, singleInvoice: true } as const;

export const DIGITAL_CARD_BASIC_UPDATE_KINDS = ['name', 'address', 'email', 'telephone', 'position', 'company information', 'website', 'message'] as const;
/** Smart Updates reach people through the saved card link; notices are optional and never native mobile push. */
export const DIGITAL_CARD_PRO_CAPABILITIES = { marketingUpdates: true, optionalNotifications: ['web', 'email', 'wallet'], nativePushAlerts: false, companyAnalytics: true } as const;

/** Public link of the fictional demo card (the same card the printed QR code opens). Never add the owner token. */
export const DIGITAL_CARD_DEMO_URL = 'https://cards.ovelainteractive.com/card/dario-engler?ref=website';
/** Example Smart Update: the free calculator on IIPE.exchange. */
export const IIPE_CALCULATOR_URL = 'https://iipe.exchange/property-cost-calculator';
