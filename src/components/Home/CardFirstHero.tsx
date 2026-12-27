import liveCard from '@/assets/digital-cards/dario-live-card.png.asset.json';
import qrCode from '@/assets/digital-cards/dario-card-qr.png.asset.json';
import { hostedAssetUrl } from '@/lib/hostedAssetUrl';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cardComparisonPath, getCardFirstCopy, localizedPrefix } from '@/config/cardFirstSite';
import { getCardShowcaseCopy } from '@/config/cardShowcaseCopy';
import { DIGITAL_CARD_DEMO_URL } from '@/config/digitalCards';
import { trackEvent } from '@/lib/analytics';
export function CardFirstHero() {
  const { i18n } = useTranslation();
  const c = getCardFirstCopy(i18n.language);
  const s = getCardShowcaseCopy(i18n.language);
  const prefix = localizedPrefix(i18n.language);
  return <section className="card-first-hero">
    <div className="card-hero-copy">
      <p className="mb-5 text-xs text-solution-gold">OVELA INTERACTIVE / OVELA DIGITAL CARDS</p>
      <h1 className="max-w-2xl font-playfair text-4xl leading-[1.12] sm:text-5xl lg:text-6xl">{c.headline}</h1>
      <p className="mb-8 mt-6 max-w-xl text-base leading-relaxed text-solution-muted md:text-lg">{c.intro}</p>
      <div className="flex flex-wrap items-center gap-4">
        <Button asChild className="card-primary-action h-auto min-h-12 whitespace-normal px-6 py-3"><Link to={cardComparisonPath(prefix)} onClick={() => trackEvent('card_compare_click', { location: 'home_hero' })}>{c.get}<ArrowRight className="shrink-0" /></Link></Button>
      </div>
      <ul className="card-hero-trust">{s.trust.map(item => <li key={item}><Check className="h-3.5 w-3.5 shrink-0 text-solution-gold" aria-hidden="true" />{item}</li>)}</ul>
    </div>
    <div className="card-hero-product">
      <div className="relative">
        <a href={DIGITAL_CARD_DEMO_URL} target="_blank" rel="noopener noreferrer" aria-label={s.openLive} className="product-phone product-phone-link" onClick={() => trackEvent('card_live_demo_click', { location: 'home_hero' })}>
          <span className="phone-camera" aria-hidden="true" />
          <img src={hostedAssetUrl(liveCard)} alt="Ovela Digital Card — fictional Dario Engler profile and contact actions" className="phone-screen" fetchPriority="high" decoding="async" />
          <span className="phone-live-badge"><span className="phone-live-dot" aria-hidden="true" />{s.live}<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></span>
        </a>
        <div className="hero-qr">
          <img src={hostedAssetUrl(qrCode)} alt="QR code for Dario Engler’s demo Ovela Digital Card" width={112} height={112} loading="eager" decoding="async" />
          <div className="hero-qr-text">
            <p className="text-xs font-medium text-solution-foreground">{s.scanTitle}</p>
            <p className="mt-1 text-[11px] leading-snug text-solution-muted">{s.scanText}</p>
          </div>
        </div>
      </div>
      <p className="mt-5 text-center text-xs text-solution-muted"><span className="mb-1 block text-solution-gold md:hidden">{s.tapHint}</span>{s.caption}</p>
    </div>
  </section>;
}
