import { cardFirstCopy } from '../config/cardFirstSite';
import { aboutCopy } from '../config/aboutCopy';
/**
 * Shared per-language SEO strings for pages that are also emitted
 * as static prerendered HTML (see scripts/prerender-localized.ts).
 *
 * Both the build-time prerender AND the runtime React pages read from
 * this single source of truth, so the title/description that Google
 * sees in the static HTML matches what react-helmet / useSEO writes
 * after client hydration. Without this, English titles would clobber
 * the prerendered localized ones and GSC flagged the pages as
 * "Duplicate, Google chose different canonical than user."
 */

export type Lang = 'en' | 'es' | 'fr' | 'de' | 'pt' | 'ca';

export interface PageContent {
  title: string;
  description: string;
  h1: string;
  intro: string;
}

export interface PageDef {
  path: string;
  byLang: Record<Lang, PageContent>;
}

const CARD_FIRST_PAGES: PageDef[] = ['/', '/digital-cards'].map(path => ({
  path,
  byLang: Object.fromEntries(Object.entries(cardFirstCopy).map(([lang, c]) => [lang, {
    title: 'Ovela Digital Cards | Ovela Interactive',
    description: c.intro,
    h1: path === '/digital-cards' ? 'Ovela Digital Card' : c.headline,
    intro: c.intro,
  }])) as Record<Lang, PageContent>,
}));
export const LOCALIZED_PAGES: PageDef[] = [
  ...CARD_FIRST_PAGES,
  {
    path: '/about',
    byLang: Object.fromEntries(Object.entries(aboutCopy).map(([lang, c]) => [lang, {
      title: c.seoTitle, description: c.intro, h1: c.headline, intro: c.intro,
    }])) as Record<Lang, PageContent>,
  },
  {
    path: '/contact',
    byLang: {
      en: { title: "Contact Ovela Interactive | Ovela Digital Cards", description: "Questions about Ovela Digital Cards for yourself or your team? Send us a message and we reply by email in your language within one business day.", h1: "Contact Ovela Interactive", intro: "Tell us what you need from your Ovela Digital Card — for yourself or for a whole team — and we will reply by email within one business day." },
      es: { title: "Contacta con Ovela Interactive | Ovela Digital Cards", description: "¿Preguntas sobre Ovela Digital Cards para ti o para tu equipo? Envíanos un mensaje y te respondemos por email en tu idioma en un día laborable.", h1: "Contacta con Ovela Interactive", intro: "Cuéntanos qué necesitas de tu Ovela Digital Card, para ti o para todo un equipo, y te responderemos por email en un día laborable." },
      fr: { title: "Contactez Ovela Interactive | Ovela Digital Cards", description: "Des questions sur Ovela Digital Cards pour vous ou votre équipe ? Envoyez-nous un message : nous répondons par e-mail dans votre langue sous un jour ouvré.", h1: "Contactez Ovela Interactive", intro: "Dites-nous ce que vous attendez de votre Ovela Digital Card, pour vous ou pour toute une équipe, et nous vous répondrons par e-mail sous un jour ouvré." },
      de: { title: "Kontakt zu Ovela Interactive | Ovela Digital Cards", description: "Fragen zu Ovela Digital Cards für Sie oder Ihr Team? Schreiben Sie uns – wir antworten per E-Mail in Ihrer Sprache innerhalb eines Werktags.", h1: "Kontakt zu Ovela Interactive", intro: "Sagen Sie uns, was Ihre Ovela Digital Card leisten soll – für Sie oder ein ganzes Team – und wir antworten per E-Mail innerhalb eines Werktags." },
      pt: { title: "Contacte a Ovela Interactive | Ovela Digital Cards", description: "Dúvidas sobre os Ovela Digital Cards para si ou para a sua equipa? Envie-nos uma mensagem e respondemos por email no seu idioma num dia útil.", h1: "Contacte a Ovela Interactive", intro: "Diga-nos o que precisa do seu Ovela Digital Card, para si ou para toda uma equipa, e respondemos por email num dia útil." },
      ca: { title: "Contacta amb Ovela Interactive | Ovela Digital Cards", description: "Preguntes sobre Ovela Digital Cards per a tu o per al teu equip? Envia’ns un missatge i et responem per correu en el teu idioma en un dia laborable.", h1: "Contacta amb Ovela Interactive", intro: "Explica’ns què necessites de la teva Ovela Digital Card, per a tu o per a tot un equip, i et respondrem per correu en un dia laborable." },
    },
  },
];

/**
 * Return the localized {title, description, h1, intro} for a given
 * (path, lang). Falls back to English content if the language variant
 * is missing; returns undefined if the path is not managed here.
 */
export function getLocalizedPageSEO(path: string, lang: string): PageContent | undefined {
  const page = LOCALIZED_PAGES.find((p) => p.path === path);
  if (!page) return undefined;
  const l = (lang?.split('-')[0] || 'en') as Lang;
  return page.byLang[l] || page.byLang.en;
}
