import { useTranslation } from 'react-i18next';
import { ArrowUpRight, Zap, RefreshCw, Users, ShieldCheck } from 'lucide-react';
import { FooterMinimal } from '@/components/Home/FooterMinimal';
import { useSEO } from '@/hooks/useSEO';
import { getAboutCopy, IIPE_LINK_LABEL } from '@/config/aboutCopy';
import { IIPE_PARTNER_URL } from '@/config/cardFirstSite';
import { trackEvent } from '@/lib/analytics';

const FOCUS_ICONS = [Zap, RefreshCw, Users, ShieldCheck];

const About = () => {
  const { i18n } = useTranslation();
  const c = getAboutCopy(i18n.language);
  useSEO({ path: '/about' });
  return <div className="bg-solution text-solution-foreground">
    <section className="px-6 pb-14 pt-32 md:pb-20 md:pt-40">
      <div className="mx-auto max-w-4xl">
        <p className="mb-5 text-xs uppercase text-solution-gold">{c.eyebrow}</p>
        <h1 className="font-playfair text-4xl leading-[1.12] sm:text-5xl lg:text-6xl">{c.headline}</h1>
        <p className="mt-7 max-w-3xl text-base leading-relaxed text-solution-muted md:text-lg">{c.intro}</p>
      </div>
    </section>
    <section className="border-y border-solution-border px-6 py-14 md:py-16">
      <div className="mx-auto grid max-w-6xl gap-7 md:grid-cols-[1fr_1.3fr]">
        <h2 className="font-playfair text-3xl md:text-4xl">{c.whyTitle}</h2>
        <p className="text-base leading-relaxed text-solution-muted">{c.whyText}</p>
      </div>
    </section>
    <section className="px-6 py-14 md:py-16">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-9 font-playfair text-3xl md:text-4xl">{c.focusTitle}</h2>
        <div className="grid gap-5 md:grid-cols-2">{c.focus.map(([title, text], index) => {
          const Icon = FOCUS_ICONS[index];
          return <article key={title} className="rounded-lg border border-solution-border bg-solution-surface p-7">
            <div className="mb-4 flex items-center gap-3 text-solution-gold"><span className="text-xs">0{index + 1}</span><Icon className="h-5 w-5" /></div>
            <h3 className="mb-3 text-lg font-medium">{title}</h3>
            <p className="text-sm leading-relaxed text-solution-muted">{text}</p>
          </article>;
        })}</div>
      </div>
    </section>
    <section id="iipe" className="border-y border-solution-border px-6 py-14 md:py-16">
      <div className="mx-auto grid max-w-6xl gap-7 md:grid-cols-[1fr_1.3fr]">
        <h2 className="font-playfair text-3xl md:text-4xl">{c.ecoTitle}</h2>
        <p className="text-base leading-relaxed text-solution-muted">
          {c.ecoBefore}
          <a href={IIPE_PARTNER_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-baseline gap-0.5 font-medium text-solution-cyan underline underline-offset-4 hover:text-solution-foreground" onClick={() => trackEvent('iipe_partner_click', { location: 'about' })}>{IIPE_LINK_LABEL}<ArrowUpRight className="h-3.5 w-3.5 self-center" aria-hidden="true" /></a>
          {c.ecoAfter}
        </p>
      </div>
    </section>
    <section className="px-6 py-14 md:py-16">
      <div className="mx-auto grid max-w-6xl gap-7 md:grid-cols-[1fr_1.3fr]">
        <h2 className="font-playfair text-3xl md:text-4xl">{c.baseTitle}</h2>
        <p className="text-base leading-relaxed text-solution-muted">{c.baseText}</p>
      </div>
    </section>
    <FooterMinimal />
  </div>;
};

export default About;
