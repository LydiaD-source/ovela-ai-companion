import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Expand } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { digitalSolutionsCopy } from '@/components/Home/SolutionsSection';
import { DIGITAL_CARD_PLANS, DIGITAL_CARD_DEMO_URL } from '@/config/digitalCards';
import { getCardShowcaseCopy, withTeamPrices } from '@/config/cardShowcaseCopy';
import { useSEO } from '@/hooks/useSEO';
import overview from '@/assets/digital-cards/01-card-overview.png.asset.json';
import actions from '@/assets/digital-cards/actions.png.asset.json';
import film from '@/assets/digital-cards/film.png.asset.json';
import audience from '@/assets/digital-cards/audience-agency.png.asset.json';
import complete from '@/assets/digital-cards/00-complete-card.png.asset.json';
import { hostedAssetUrl } from '@/lib/hostedAssetUrl';
import { digitalCardEnquiryPath } from '@/config/digitalCardEnquiry';
import { DigitalCardBenefits } from '@/components/Home/DigitalCardBenefits';

const DigitalCards = () => {
  const { i18n } = useTranslation();
  const language = i18n.language.split('-')[0];
  const c = digitalSolutionsCopy[language as keyof typeof digitalSolutionsCopy] ?? digitalSolutionsCopy.en;
  const prefix = ['es', 'fr', 'de', 'pt', 'ca'].includes(language) ? `/${language}` : '';
  const show = getCardShowcaseCopy(language);
  const [selected, setSelected] = useState<{ url: string; title: string } | null>(null);
  useSEO({ path: '/digital-cards', title: `Ovela Digital Cards | ${c[7]}`, description: c[9] });
  const screenshots = [
    { url: hostedAssetUrl(actions), title: 'Contact & sharing' },
    { url: hostedAssetUrl(audience), title: 'Professional introduction' },
    { url: hostedAssetUrl(film), title: 'Featured presentation' },
  ];
  return (
    <div className="min-h-screen bg-solution px-6 pb-16 pt-28 text-solution-foreground">
      <div className="mx-auto max-w-6xl">
        <Button asChild variant="link" className="mb-8 px-0 text-solution-muted"><Link to={`${prefix}/`}><ArrowLeft /> Ovela Interactive</Link></Button>
        <header className="max-w-3xl">
          <p className="mb-3 text-xs uppercase text-solution-gold">Ovela Interactive</p>
          <h1 className="font-playfair text-4xl leading-tight md:text-5xl">Ovela Digital Card</h1>
          <h2 className="mt-4 font-playfair text-2xl text-solution-gold">{c[7]}</h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-solution-muted">{c[9]}</p>
          <p className="mt-4 text-solution-gold">{c[8]}</p>
        </header>
        <div className="my-10 grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <figure id="demo" className="min-w-0 scroll-mt-24">
            <Button variant="ghost" className="h-auto w-full overflow-hidden rounded-lg border border-solution-border bg-solution-surface p-0 hover:bg-solution-surface" onClick={() => setSelected({ url: hostedAssetUrl(complete), title: 'Complete demo card' })} aria-label="View complete demo card">
              <img src={hostedAssetUrl(overview)} alt="Fictional Dario Engler Digital Card profile and contact actions" className="max-h-[640px] w-full object-contain object-top" />
            </Button>
            <figcaption className="mt-3 flex items-center justify-between gap-3 text-xs text-solution-muted"><a href={DIGITAL_CARD_DEMO_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-solution-gold hover:underline">{show.openLive}<ArrowUpRight className="h-3.5 w-3.5" /></a><Button variant="link" className="h-auto p-0 text-xs text-solution-gold" onClick={() => setSelected({ url: hostedAssetUrl(complete), title: 'Complete demo card' })}>Full card <Expand /></Button></figcaption>
          </figure>
          <section id="plans" className="min-w-0 scroll-mt-24">
            <h2 className="mb-4 font-playfair text-3xl">{c[14]}</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {DIGITAL_CARD_PLANS.map(plan => <article key={plan.id} className={`flex min-w-0 flex-col rounded-lg border bg-solution-surface p-5 ${plan.id === 'pro' ? 'border-solution-gold/50' : 'border-solution-border'}`}>
                <h3 className="text-lg font-medium">{plan.name}</h3>
                <p className="mt-4"><strong className="font-playfair text-4xl text-solution-gold">€{plan.monthlyPrice}</strong><span className="text-sm text-solution-muted">/{c[25]}</span></p>
                <p className="mb-6 mt-1 text-sm text-solution-muted">€{plan.yearlyPrice}/{c[26]} · per person</p>
                <ul className="mb-6 space-y-3 text-sm text-solution-muted">{(plan.id === 'basic' ? [c[15], c[16], c[17], language === 'en' ? '1 update per month — contact details or a message' : `${plan.profileUpdatesPerMonth} ${c[18]}`] : [c[19], `≤ ${plan.smartUpdatesPerMonth} ${c[20]}`, c[21], c[22], 'Company-level card and link analytics', 'Optional web, email or wallet notifications*']).map(item => <li key={item} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-solution-gold" /><span>{item}</span></li>)}</ul>
                <Button asChild variant="outline" className="mt-auto h-auto whitespace-normal border-solution-gold/50 bg-transparent py-3 text-solution-gold hover:bg-solution-gold hover:text-solution"><Link rel="nofollow" to={digitalCardEnquiryPath(prefix, plan.id)}>{c[23]} <ArrowRight /></Link></Button>
              </article>)}
              <article className="flex min-w-0 flex-col gap-4 rounded-lg border border-solution-cyan/40 bg-solution-surface p-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <h3 className="text-lg font-medium">{show.team.name} <span className="ml-2 text-sm text-solution-cyan">{show.team.from} {show.team.unit} · {show.team.price}</span></h3>
                  <ul className="mt-3 space-y-2 text-sm text-solution-muted">{show.team.features.map(item => <li key={item} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-solution-cyan" /><span>{withTeamPrices(item)}</span></li>)}</ul>
                </div>
                <Button asChild variant="outline" className="h-auto shrink-0 whitespace-normal border-solution-cyan/50 bg-transparent py-3 text-solution-cyan hover:bg-solution-cyan hover:text-solution"><Link rel="nofollow" to={digitalCardEnquiryPath(prefix, 'team')}>{show.team.cta} <ArrowRight /></Link></Button>
              </article>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-solution-muted">Demo screenshots show the existing card. Contact details are fictional; the demo concierge uses prewritten replies. *Smart Updates appear on the saved card link; notifications are optional and depend on each contact’s choice and device. Isabella can note your enquiry; the team will confirm availability and work out the details.</p>
          </section>
        </div>
        <DigitalCardBenefits />
        <section className="border-t border-solution-border pt-8">
          <h2 className="mb-6 font-playfair text-3xl">More than a business card</h2>
          <div className="grid items-start gap-5 md:grid-cols-3">{screenshots.map(image => <figure key={image.title}>
            <Button variant="ghost" className="h-auto w-full overflow-hidden rounded-lg border border-solution-border p-0 hover:bg-solution-surface" onClick={() => setSelected(image)} aria-label={`View ${image.title}`}><img src={image.url} alt={`Ovela demo card — ${image.title}`} className="w-full" loading="lazy" /></Button>
            <figcaption className="mt-3 text-sm text-solution-muted">{image.title}</figcaption>
          </figure>)}</div>
        </section>
        <footer className="mt-12 border-t border-solution-border pt-6 text-sm text-solution-muted">Powered by Ovela Interactive.</footer>
      </div>
      <Dialog open={Boolean(selected)} onOpenChange={open => { if (!open) setSelected(null); }}>
        <DialogContent className="solution-dialog w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-lg border-solution-border bg-solution text-solution-foreground">
          <DialogTitle className="pr-6 tracking-normal">{selected?.title}</DialogTitle>
          <DialogDescription className="text-solution-muted">Ovela Digital Card · Fictional product demo</DialogDescription>
          {selected && <img src={selected.url} alt={selected.title} className="mx-auto h-auto w-full max-w-lg" />}
        </DialogContent>
      </Dialog>
    </div>
  );
};
export default DigitalCards;