import { useTranslation } from 'react-i18next';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import liveCard from '@/assets/digital-cards/dario-live-card.png.asset.json';
import smartUpdate from '@/assets/digital-cards/dario-smart-update.png.asset.json';
import report from '@/assets/digital-cards/iipe-property-report-example.jpg.asset.json';
import { hostedAssetUrl } from '@/lib/hostedAssetUrl';
import { getCardShowcaseCopy } from '@/config/cardShowcaseCopy';
import { DIGITAL_CARD_DEMO_URL, IIPE_CALCULATOR_URL } from '@/config/digitalCards';
import { trackEvent } from '@/lib/analytics';

/** Side by side: Dario's saved card, and the same card after a Pro Smart Update. */
export const SmartUpdateShowcase = () => {
  const { i18n } = useTranslation();
  const { su, openLive } = getCardShowcaseCopy(i18n.language);
  const openReport = () => trackEvent('smart_update_example_click', { location: 'home' });
  return <section id="smart-updates" className="scroll-mt-24 border-t border-solution-border px-6 py-14 md:py-20">
    <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <div>
        <p className="mb-4 text-xs uppercase tracking-[0.14em] text-solution-gold">{su.eyebrow}</p>
        <h2 className="font-playfair text-3xl leading-tight md:text-4xl">{su.title}</h2>
        <p className="mt-5 max-w-md text-base leading-relaxed text-solution-muted">{su.text}</p>
        <ul className="mt-6 space-y-3 text-sm text-solution-muted">{su.points.map(point => <li key={point} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-solution-gold" aria-hidden="true" /><span>{point}</span></li>)}</ul>
        <a href={IIPE_CALCULATOR_URL} target="_blank" rel="noopener noreferrer" aria-label={su.openReport} onClick={openReport} className="report-tab mt-8">
          <img src={hostedAssetUrl(report)} alt="Example IIPE property cost and savings report" loading="lazy" decoding="async" />
          <span className="min-w-0"><span className="block text-sm font-medium text-solution-foreground">{su.tab}</span><span className="mt-1 block text-xs text-solution-muted">{su.tabSub}</span></span>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-solution-gold" aria-hidden="true" />
        </a>
      </div>
      <div className="smart-update-pair">
        <figure>
          <a href={DIGITAL_CARD_DEMO_URL} target="_blank" rel="noopener noreferrer" aria-label={openLive} className="product-phone product-phone-link is-compact" onClick={() => trackEvent('card_live_demo_click', { location: 'home_smart_update' })}>
            <span className="phone-camera" aria-hidden="true" />
            <img src={hostedAssetUrl(liveCard)} alt="Dario Engler’s demo card as saved by a contact" className="phone-screen" loading="lazy" decoding="async" />
          </a>
          <figcaption>{su.before}</figcaption>
        </figure>
        <ArrowRight className="smart-update-arrow" aria-hidden="true" />
        <figure>
          <a href={IIPE_CALCULATOR_URL} target="_blank" rel="noopener noreferrer" aria-label={su.openReport} className="product-phone product-phone-link is-compact is-updated" onClick={openReport}>
            <span className="phone-camera" aria-hidden="true" />
            <img src={hostedAssetUrl(smartUpdate)} alt="The same card after a Smart Update featuring a free property fees assessment from IIPE.exchange" className="phone-screen" loading="lazy" decoding="async" />
          </a>
          <figcaption className="text-solution-gold">{su.after}</figcaption>
        </figure>
      </div>
    </div>
  </section>;
};
