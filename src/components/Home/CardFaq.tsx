import { useTranslation } from 'react-i18next';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { getCardShowcaseCopy, withTeamPrices } from '@/config/cardShowcaseCopy';

export const CardFaq = () => {
  const { i18n } = useTranslation();
  const { faqTitle, faq } = getCardShowcaseCopy(i18n.language);
  return <section id="faq" className="scroll-mt-24 border-t border-solution-border px-6 py-14 md:py-16">
    <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
      <h2 className="font-playfair text-3xl md:text-4xl">{faqTitle}</h2>
      <Accordion type="single" collapsible defaultValue="faq-0" className="border-t border-solution-border">
        {faq.map((item, index) => <AccordionItem key={item.q} value={`faq-${index}`} className="border-solution-border">
          <AccordionTrigger className="py-5 text-left text-base font-medium hover:text-solution-gold hover:no-underline [&>svg]:text-solution-gold">{item.q}</AccordionTrigger>
          <AccordionContent className="max-w-2xl pb-5 text-sm leading-relaxed text-solution-muted">{withTeamPrices(item.a)}</AccordionContent>
        </AccordionItem>)}
      </Accordion>
    </div>
  </section>;
};
