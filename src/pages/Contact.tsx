import React from 'react';
import { Mail, MapPin, Clock, Phone } from 'lucide-react';
import { FooterMinimal } from '@/components/Home/FooterMinimal';
import { getLocalizedPageSEO } from '@/lib/localizedPageSEO';
import { useSEO } from '@/hooks/useSEO';
import { useStructuredData } from '@/hooks/useStructuredData';
import { useTranslation } from 'react-i18next';
import ContactMessageForm from '@/components/UI/ContactMessageForm';

const BASE_URL = 'https://www.ovelainteractive.com';

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${BASE_URL}/#business`,
  "name": "Ovela Interactive",
  "image": `${BASE_URL}/images/ovela-digital-card-og.png`,
  "logo": `${BASE_URL}/favicon.png`,
  "url": BASE_URL,
  "telephone": "+376699369",
  "email": "support@ovelainteractive.com",
  "priceRange": "$$",
  "description": "Ovela Interactive is an Andorra-based digital product company building Ovela Digital Cards — digital business cards for professionals, founders and teams.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Avinguda Les Escoles 7",
    "addressLocality": "Les Escaldes-Engordany",
    "postalCode": "AD700",
    "addressCountry": "AD"
  },
  "areaServed": ["AD", "ES", "FR", "PT", "DE", "EU"],
  "openingHoursSpecification": [{
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    "opens": "09:00",
    "closes": "18:00"
  }],
  "contactPoint": [{
    "@type": "ContactPoint",
    "telephone": "+376699369",
    "email": "support@ovelainteractive.com",
    "contactType": "sales",
    "areaServed": ["AD", "ES", "FR", "PT", "DE", "EU"],
    "availableLanguage": ["English", "Spanish", "French", "Catalan", "Portuguese", "German"]
  }]
};

const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "name": "Contact Ovela Interactive",
  "url": `${BASE_URL}/contact`,
  "description": "Contact Ovela Interactive about Ovela Digital Cards for yourself or your team.",
  "mainEntity": { "@id": `${BASE_URL}/#business` }
};

const Contact = () => {
  const { i18n } = useTranslation();
  const seo = getLocalizedPageSEO('/contact', i18n.language);

  useSEO({ path: '/contact' });

  useStructuredData([localBusinessSchema, contactPageSchema], 'contact-structured-data');

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(180deg, #0A0A23 0%, #1a1a3e 100%)' }}>
      {/* Hero */}
      <section className="relative w-full pt-24 pb-12 md:pt-32 md:pb-16 text-center px-4">
        <div className="max-w-3xl mx-auto">
          <p className="mb-5 text-xs uppercase" style={{ color: '#D4AF37' }}>Ovela Digital Cards</p>
          <h1 className="font-playfair text-4xl md:text-6xl mb-6" style={{ color: '#D4AF37' }}>
            {seo?.h1}
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed" style={{ color: 'rgba(255,255,255,0.85)' }}>
            {seo?.intro}
          </p>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-xs mx-auto h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.4), transparent)' }} />

      {/* Send Us a Message */}
      <section className="w-full py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-playfair text-2xl md:text-3xl text-center mb-3" style={{ color: '#D4AF37' }}>
            Send Us a Message
          </h2>
          <p className="text-center mb-8 text-base" style={{ color: 'rgba(255,255,255,0.7)' }}>
            Write to us here and we'll reply by email within one business day.
          </p>
          <ContactMessageForm />
        </div>
      </section>

      {/* Direct Contact — Secondary */}
      <section className="w-full py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-playfair text-2xl md:text-3xl text-center mb-8" style={{ color: 'rgba(255,255,255,0.7)' }}>
            Prefer Direct Contact?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {[
              { icon: Phone, title: 'Phone', value: '+376 699 369', href: 'tel:+376699369' },
              { icon: Mail, title: 'Email', value: 'support@ovelainteractive.com' },
              { icon: MapPin, title: 'Office', value: 'Avinguda Les Escoles 7\nAD700, Les Escaldes-Engordany\nAndorra' },
              { icon: Clock, title: 'Hours', value: 'Monday–Friday\n9am–6pm CET' },
            ].map((item, i) => (
              <div key={i} className="p-6 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <item.icon size={24} className="mx-auto mb-3" style={{ color: '#D4AF37' }} />
                <h3 className="font-semibold mb-2" style={{ color: 'rgba(255,255,255,0.9)' }}>{item.title}</h3>
                {item.href ? (
                  <a href={item.href} className="hover:opacity-80 transition-opacity text-sm" style={{ color: '#D4AF37' }}>{item.value}</a>
                ) : (
                  <p className="text-sm whitespace-pre-line break-words" style={{ color: 'rgba(255,255,255,0.5)', overflowWrap: 'anywhere' }}>{item.value}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <FooterMinimal />
    </div>
  );
};

export default Contact;
