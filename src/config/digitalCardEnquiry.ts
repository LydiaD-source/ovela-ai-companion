export const DIGITAL_CARD_CONTACT_EMAIL = 'ovelainteractive@gmail.com';

export const digitalCardEnquiryPath = (prefix: string, plan: 'basic' | 'pro' | 'team') =>
  `${prefix || '/'}?tool=digital-card&plan=${plan}`;

export const digitalCardEnquirySeed = (plan: string | null) => ({
  tool_context: 'digital_card_enquiry',
  authority_topic: plan === 'team' ? 'digital_card_team' : plan === 'pro' ? 'digital_card_pro' : 'digital_card_basic',
  initialPrompt: plan === 'team'
    ? "I'm interested in Ovela Digital Cards for my team (10 or more cards)."
    : `I'm interested in the Ovela Digital Card ${plan === 'pro' ? 'Pro' : 'Basic'} option.`,
});
