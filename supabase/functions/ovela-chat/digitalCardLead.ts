export const digitalCardLeadPayload = (
  contact: { name: string; email: string; inquiry_type: string; message: string },
  topic: string,
) => ({
  ...contact,
  message: `[Ovela Digital Card ${topic === 'digital_card_pro' ? 'Pro ' : topic === 'digital_card_basic' ? 'Basic ' : topic === 'digital_card_team' ? 'Team ' : ''}enquiry]\n${contact.message}`,
  source: 'isabella-digital-card',
});