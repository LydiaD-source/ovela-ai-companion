import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AssessmentsSection } from '@/components/Home/AssessmentsSection';
import { FooterMinimal } from '@/components/Home/FooterMinimal';
import { openIsabella } from '@/components/Isabella/IsabellaDock';
import { getCardFirstCopy } from '@/config/cardFirstSite';
import { useSEO } from '@/hooks/useSEO';
import { trackEvent } from '@/lib/analytics';
export default function Solutions() {
  const { i18n } = useTranslation();
  const c = getCardFirstCopy(i18n.language);
  useSEO({ path: '/solutions' });
  useEffect(() => { trackEvent('solutions_view'); }, []);
  return <div className="bg-solution text-solution-foreground">
    <header className="mx-auto max-w-6xl px-6 pb-12 pt-32"><p className="mb-4 text-xs text-solution-gold">OVELA INTERACTIVE / SOLUTIONS</p><h1 className="max-w-3xl font-playfair text-4xl leading-tight md:text-5xl">{c.solutionsTitle}</h1><p className="mb-6 mt-5 max-w-2xl leading-relaxed text-solution-muted">{c.solutionsIntro}</p><Button asChild variant="link" className="h-auto px-0 text-solution-gold"><a href="#tools">{c.tools}<ArrowRight /></a></Button></header>
    <section id="tools" className="scroll-mt-20"><h2 className="mx-auto max-w-6xl px-6 pt-12 font-playfair text-3xl">{c.tools}</h2><AssessmentsSection onLaunch={openIsabella} /></section>
    <FooterMinimal />
  </div>;
}
