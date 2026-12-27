import { DIGITAL_CARD_PLANS } from './digitalCards';

/** Homepage showcase copy: live demo, Team tier, Smart Update example, FAQ and Isabella's opener. */
export interface CardShowcaseCopy {
  trust: string[];
  live: string; openLive: string; scanTitle: string; scanText: string; tapHint: string; caption: string;
  team: { name: string; from: string; unit: string; price: string; text: string; features: string[]; cta: string };
  su: { eyebrow: string; title: string; text: string; before: string; after: string; points: string[]; tab: string; tabSub: string; openReport: string };
  faqTitle: string;
  faq: { q: string; a: string }[];
  isabella: { opener: string; chips: string[]; hint: string };
}

export const cardShowcaseCopy: Record<'en' | 'es' | 'fr' | 'de' | 'pt' | 'ca', CardShowcaseCopy> = {
  en: {
    trust: ['No app needed', 'iPhone & Android', 'From €2/month'],
    live: 'Live demo', openLive: 'Open Dario’s live demo card', scanTitle: 'Scan to try it', scanText: 'Save Dario’s demo card to your phone in 5 seconds.', tapHint: 'Tap the card to open the live demo', caption: 'Dario Engler · fictional demo card',
    team: { name: 'Team / Company', from: '10+', unit: 'cards', price: 'Billed annually · same price per card', text: 'Consistent branded cards for the whole team, managed in one place.', features: ['{basic} per card per year, or {pro} with Pro and Smart Updates', 'Centralised updates for every card', 'One consolidated invoice for the whole team'], cta: 'Talk to us about your team' },
    su: { eyebrow: 'Smart Updates · Pro', title: 'One card. A new reason to open it.', text: 'Publish a new product, event or offer and it appears on the card your contacts already saved. No reprint, no new link.', before: 'The saved card', after: 'After a Smart Update', points: ['Up to two Smart Updates a month on Pro', 'The saved link always opens the latest version', 'Optional web, email or wallet notifications for contacts who opt in'], tab: 'Free property fees assessment', tabSub: 'Example featured product · IIPE.exchange', openReport: 'Open the free property fees assessment on IIPE.exchange' },
    faqTitle: 'Questions, answered.',
    faq: [
      { q: 'Do my contacts need an app?', a: 'No. Your card opens in their phone’s browser from a tap, a link or a QR code. From there they can save your contact or keep the card on their phone.' },
      { q: 'Does it work on iPhone and Android?', a: 'Yes. The card runs in the browser, so it works on iPhone, Android, tablets and computers alike.' },
      { q: 'How do Smart Updates work?', a: 'On Pro you can publish up to two Smart Updates a month, such as a new product, event or announcement with a link. The update appears on your card for everyone who saved it, because the saved link always opens the latest version. Contacts who opt in can also receive an optional web, email or wallet notification.' },
      { q: 'How does team billing work?', a: 'Teams of 10 or more cards are billed annually at the same price per card: {basic} per card per year, or {pro} with Pro and Smart Updates, on one consolidated invoice. Tell Isabella how many cards you need and our team will handle the onboarding.' },
      { q: 'What about privacy and GDPR?', a: 'You decide what appears on your card and can change or unpublish it at any time. We handle personal data as set out in our Privacy Policy, and you can ask us to access, correct or delete your data.' },
    ],
    isabella: { opener: 'Hello, I’m Isabella, Ovela’s AI Ambassador. Ask me anything about Ovela Digital Cards — plans, Smart Updates or cards for your team — or tell me what you need and I’ll pass it to our team.', chips: ['How does the card work?', 'Compare Basic and Pro', 'Cards for my team'], hint: 'Questions about Digital Cards? Ask Isabella' },
  },
  es: {
    trust: ['Sin app', 'iPhone y Android', 'Desde 2 €/mes'],
    live: 'Demo en vivo', openLive: 'Abrir la tarjeta demo de Dario', scanTitle: 'Escanea y pruébala', scanText: 'Guarda la tarjeta demo de Dario en tu teléfono en 5 segundos.', tapHint: 'Toca la tarjeta para abrir la demo en vivo', caption: 'Dario Engler · tarjeta demo ficticia',
    team: { name: 'Equipo / Empresa', from: '10+', unit: 'tarjetas', price: 'Facturación anual · mismo precio por tarjeta', text: 'Tarjetas con la misma imagen de marca para todo el equipo, gestionadas desde un solo lugar.', features: ['{basic} por tarjeta al año, o {pro} con Pro y Smart Updates', 'Actualizaciones centralizadas para todas las tarjetas', 'Una sola factura consolidada para todo el equipo'], cta: 'Háblanos de tu equipo' },
    su: { eyebrow: 'Smart Updates · Pro', title: 'Una tarjeta. Un nuevo motivo para abrirla.', text: 'Publica un nuevo producto, evento u oferta y aparecerá en la tarjeta que tus contactos ya guardaron. Sin reimprimir, sin enlace nuevo.', before: 'La tarjeta guardada', after: 'Tras un Smart Update', points: ['Hasta dos Smart Updates al mes con Pro', 'El enlace guardado siempre abre la última versión', 'Avisos opcionales por web, email o wallet para quienes los acepten'], tab: 'Evaluación gratuita de gastos inmobiliarios', tabSub: 'Ejemplo de producto destacado · IIPE.exchange', openReport: 'Abrir la evaluación gratuita de gastos inmobiliarios en IIPE.exchange' },
    faqTitle: 'Preguntas, respondidas.',
    faq: [
      { q: '¿Mis contactos necesitan una app?', a: 'No. Tu tarjeta se abre en el navegador de su teléfono con un toque, un enlace o un código QR. Desde ahí pueden guardar tu contacto o conservar la tarjeta en su teléfono.' },
      { q: '¿Funciona en iPhone y Android?', a: 'Sí. La tarjeta funciona en el navegador, así que sirve igual en iPhone, Android, tabletas y ordenadores.' },
      { q: '¿Cómo funcionan los Smart Updates?', a: 'Con Pro puedes publicar hasta dos Smart Updates al mes, como un nuevo producto, evento o anuncio con un enlace. La novedad aparece en tu tarjeta para todos los que la guardaron, porque el enlace guardado siempre abre la última versión. Quienes lo acepten también pueden recibir un aviso opcional por web, email o wallet.' },
      { q: '¿Cómo se factura a los equipos?', a: 'Los equipos de 10 o más tarjetas se facturan anualmente al mismo precio por tarjeta: {basic} por tarjeta al año, o {pro} con Pro y Smart Updates, en una sola factura consolidada. Dile a Isabella cuántas tarjetas necesitas y nuestro equipo se encargará de la puesta en marcha.' },
      { q: '¿Y la privacidad y el RGPD?', a: 'Tú decides qué aparece en tu tarjeta y puedes cambiarlo o retirarlo en cualquier momento. Tratamos los datos personales según nuestra Política de Privacidad, y puedes pedirnos acceder a tus datos, corregirlos o eliminarlos.' },
    ],
    isabella: { opener: 'Hola, soy Isabella, AI Ambassador de Ovela. Pregúntame lo que quieras sobre Ovela Digital Cards — planes, Smart Updates o tarjetas para tu equipo — o cuéntame qué necesitas y se lo paso a nuestro equipo.', chips: ['¿Cómo funciona la tarjeta?', 'Comparar Basic y Pro', 'Tarjetas para mi equipo'], hint: '¿Dudas sobre Digital Cards? Pregunta a Isabella' },
  },
  fr: {
    trust: ['Sans application', 'iPhone et Android', 'Dès 2 €/mois'],
    live: 'Démo en direct', openLive: 'Ouvrir la carte démo de Dario', scanTitle: 'Scannez pour essayer', scanText: 'Enregistrez la carte démo de Dario sur votre téléphone en 5 secondes.', tapHint: 'Touchez la carte pour ouvrir la démo en direct', caption: 'Dario Engler · carte démo fictive',
    team: { name: 'Équipe / Entreprise', from: '10+', unit: 'cartes', price: 'Facturation annuelle · même prix par carte', text: 'Des cartes à l’image de la marque pour toute l’équipe, gérées au même endroit.', features: ['{basic} par carte et par an, ou {pro} avec Pro et les Smart Updates', 'Mises à jour centralisées pour chaque carte', 'Une seule facture consolidée pour toute l’équipe'], cta: 'Parlez-nous de votre équipe' },
    su: { eyebrow: 'Smart Updates · Pro', title: 'Une carte. Une nouvelle raison de l’ouvrir.', text: 'Publiez un nouveau produit, événement ou offre : il apparaît sur la carte que vos contacts ont déjà enregistrée. Sans réimpression, sans nouveau lien.', before: 'La carte enregistrée', after: 'Après un Smart Update', points: ['Jusqu’à deux Smart Updates par mois avec Pro', 'Le lien enregistré ouvre toujours la dernière version', 'Notifications web, email ou wallet facultatives pour les contacts qui les acceptent'], tab: 'Évaluation gratuite des frais immobiliers', tabSub: 'Exemple de produit mis en avant · IIPE.exchange', openReport: 'Ouvrir l’évaluation gratuite des frais immobiliers sur IIPE.exchange' },
    faqTitle: 'Vos questions, nos réponses.',
    faq: [
      { q: 'Mes contacts ont-ils besoin d’une application ?', a: 'Non. Votre carte s’ouvre dans le navigateur de leur téléphone d’un simple geste, par lien ou par QR code. Ils peuvent ensuite enregistrer votre contact ou garder la carte sur leur téléphone.' },
      { q: 'Est-ce compatible iPhone et Android ?', a: 'Oui. La carte fonctionne dans le navigateur : iPhone, Android, tablettes et ordinateurs.' },
      { q: 'Comment fonctionnent les Smart Updates ?', a: 'Avec Pro, vous publiez jusqu’à deux Smart Updates par mois : un nouveau produit, un événement ou une annonce avec un lien. La nouveauté apparaît sur votre carte pour tous ceux qui l’ont enregistrée, car le lien enregistré ouvre toujours la dernière version. Les contacts qui l’acceptent peuvent aussi recevoir une notification facultative par web, email ou wallet.' },
      { q: 'Comment se passe la facturation des équipes ?', a: 'Les équipes de 10 cartes ou plus sont facturées annuellement au même prix par carte : {basic} par carte et par an, ou {pro} avec Pro et les Smart Updates, sur une seule facture consolidée. Indiquez à Isabella le nombre de cartes et notre équipe s’occupe de la mise en place.' },
      { q: 'Qu’en est-il de la confidentialité et du RGPD ?', a: 'Vous décidez de ce qui figure sur votre carte et pouvez le modifier ou le retirer à tout moment. Nous traitons les données personnelles conformément à notre Politique de confidentialité, et vous pouvez nous demander d’accéder à vos données, de les corriger ou de les supprimer.' },
    ],
    isabella: { opener: 'Bonjour, je suis Isabella, AI Ambassador d’Ovela. Posez-moi vos questions sur les Ovela Digital Cards — formules, Smart Updates ou cartes pour votre équipe — ou dites-moi ce qu’il vous faut et je le transmets à notre équipe.', chips: ['Comment fonctionne la carte ?', 'Comparer Basic et Pro', 'Des cartes pour mon équipe'], hint: 'Une question sur les Digital Cards ? Demandez à Isabella' },
  },
  de: {
    trust: ['Keine App nötig', 'iPhone & Android', 'Ab 2 €/Monat'],
    live: 'Live-Demo', openLive: 'Darios Live-Demokarte öffnen', scanTitle: 'Scannen und testen', scanText: 'Speichern Sie Darios Demokarte in 5 Sekunden auf Ihrem Telefon.', tapHint: 'Tippen Sie auf die Karte, um die Live-Demo zu öffnen', caption: 'Dario Engler · fiktive Demokarte',
    team: { name: 'Team / Unternehmen', from: '10+', unit: 'Karten', price: 'Jährliche Abrechnung · gleicher Preis pro Karte', text: 'Einheitlich gestaltete Karten für das ganze Team, zentral verwaltet.', features: ['{basic} pro Karte und Jahr, oder {pro} mit Pro und Smart Updates', 'Zentrale Aktualisierungen für jede Karte', 'Eine Sammelrechnung für das gesamte Team'], cta: 'Sprechen Sie mit uns über Ihr Team' },
    su: { eyebrow: 'Smart Updates · Pro', title: 'Eine Karte. Ein neuer Grund, sie zu öffnen.', text: 'Veröffentlichen Sie ein neues Produkt, Event oder Angebot – es erscheint auf der Karte, die Ihre Kontakte bereits gespeichert haben. Kein Neudruck, kein neuer Link.', before: 'Die gespeicherte Karte', after: 'Nach einem Smart Update', points: ['Bis zu zwei Smart Updates pro Monat mit Pro', 'Der gespeicherte Link öffnet immer die neueste Version', 'Optionale Web-, E-Mail- oder Wallet-Benachrichtigungen für Kontakte, die zustimmen'], tab: 'Kostenlose Immobilien-Nebenkostenprüfung', tabSub: 'Beispiel für ein vorgestelltes Produkt · IIPE.exchange', openReport: 'Kostenlose Immobilien-Nebenkostenprüfung auf IIPE.exchange öffnen' },
    faqTitle: 'Fragen, beantwortet.',
    faq: [
      { q: 'Brauchen meine Kontakte eine App?', a: 'Nein. Ihre Karte öffnet sich per Fingertipp, Link oder QR-Code im Browser des Telefons. Dort können Ihre Kontakte Sie speichern oder die Karte auf dem Telefon behalten.' },
      { q: 'Funktioniert sie auf iPhone und Android?', a: 'Ja. Die Karte läuft im Browser und funktioniert daher auf iPhone, Android, Tablets und Computern.' },
      { q: 'Wie funktionieren Smart Updates?', a: 'Mit Pro veröffentlichen Sie bis zu zwei Smart Updates pro Monat, etwa ein neues Produkt, ein Event oder eine Ankündigung mit Link. Das Update erscheint auf Ihrer Karte bei allen, die sie gespeichert haben, denn der gespeicherte Link öffnet immer die neueste Version. Kontakte, die zustimmen, können zusätzlich eine optionale Web-, E-Mail- oder Wallet-Benachrichtigung erhalten.' },
      { q: 'Wie funktioniert die Team-Abrechnung?', a: 'Teams ab 10 Karten werden jährlich zum gleichen Preis pro Karte abgerechnet: {basic} pro Karte und Jahr, oder {pro} mit Pro und Smart Updates, auf einer Sammelrechnung. Nennen Sie Isabella die Anzahl der Karten, und unser Team übernimmt die Einrichtung.' },
      { q: 'Wie steht es um Datenschutz und DSGVO?', a: 'Sie entscheiden, was auf Ihrer Karte erscheint, und können es jederzeit ändern oder zurückziehen. Wir verarbeiten personenbezogene Daten gemäß unserer Datenschutzerklärung; Sie können Auskunft, Berichtigung oder Löschung Ihrer Daten verlangen.' },
    ],
    isabella: { opener: 'Hallo, ich bin Isabella, AI Ambassador von Ovela. Fragen Sie mich alles zu den Ovela Digital Cards – Tarife, Smart Updates oder Karten für Ihr Team – oder sagen Sie mir, was Sie brauchen, und ich gebe es an unser Team weiter.', chips: ['Wie funktioniert die Karte?', 'Basic und Pro vergleichen', 'Karten für mein Team'], hint: 'Fragen zu Digital Cards? Fragen Sie Isabella' },
  },
  pt: {
    trust: ['Sem aplicação', 'iPhone e Android', 'Desde 2 €/mês'],
    live: 'Demo ao vivo', openLive: 'Abrir o cartão demo do Dario', scanTitle: 'Digitalize e experimente', scanText: 'Guarde o cartão demo do Dario no seu telefone em 5 segundos.', tapHint: 'Toque no cartão para abrir a demo ao vivo', caption: 'Dario Engler · cartão demo fictício',
    team: { name: 'Equipa / Empresa', from: '10+', unit: 'cartões', price: 'Faturação anual · mesmo preço por cartão', text: 'Cartões com a mesma imagem de marca para toda a equipa, geridos num só lugar.', features: ['{basic} por cartão por ano, ou {pro} com o Pro e Smart Updates', 'Atualizações centralizadas para todos os cartões', 'Uma única fatura consolidada para toda a equipa'], cta: 'Fale-nos da sua equipa' },
    su: { eyebrow: 'Smart Updates · Pro', title: 'Um cartão. Um novo motivo para o abrir.', text: 'Publique um novo produto, evento ou oferta e ele aparece no cartão que os seus contactos já guardaram. Sem reimpressão, sem nova ligação.', before: 'O cartão guardado', after: 'Após uma Smart Update', points: ['Até duas Smart Updates por mês com o Pro', 'A ligação guardada abre sempre a versão mais recente', 'Notificações opcionais por web, email ou wallet para os contactos que aceitarem'], tab: 'Avaliação gratuita de custos imobiliários', tabSub: 'Exemplo de produto em destaque · IIPE.exchange', openReport: 'Abrir a avaliação gratuita de custos imobiliários em IIPE.exchange' },
    faqTitle: 'Perguntas, respondidas.',
    faq: [
      { q: 'Os meus contactos precisam de uma aplicação?', a: 'Não. O seu cartão abre no navegador do telefone com um toque, uma ligação ou um código QR. A partir daí podem guardar o seu contacto ou manter o cartão no telefone.' },
      { q: 'Funciona em iPhone e Android?', a: 'Sim. O cartão funciona no navegador, por isso serve em iPhone, Android, tablets e computadores.' },
      { q: 'Como funcionam as Smart Updates?', a: 'Com o Pro pode publicar até duas Smart Updates por mês, como um novo produto, evento ou anúncio com uma ligação. A novidade aparece no seu cartão para todos os que o guardaram, porque a ligação guardada abre sempre a versão mais recente. Os contactos que aceitarem podem ainda receber uma notificação opcional por web, email ou wallet.' },
      { q: 'Como funciona a faturação para equipas?', a: 'As equipas com 10 ou mais cartões são faturadas anualmente ao mesmo preço por cartão: {basic} por cartão por ano, ou {pro} com o Pro e Smart Updates, numa única fatura consolidada. Diga à Isabella quantos cartões precisa e a nossa equipa trata da implementação.' },
      { q: 'E a privacidade e o RGPD?', a: 'É você quem decide o que aparece no seu cartão e pode alterá-lo ou retirá-lo a qualquer momento. Tratamos os dados pessoais de acordo com a nossa Política de Privacidade, e pode pedir-nos para aceder aos seus dados, corrigi-los ou eliminá-los.' },
    ],
    isabella: { opener: 'Olá, sou a Isabella, AI Ambassador da Ovela. Pergunte-me o que quiser sobre os Ovela Digital Cards — planos, Smart Updates ou cartões para a sua equipa — ou diga-me o que precisa e eu passo à nossa equipa.', chips: ['Como funciona o cartão?', 'Comparar Basic e Pro', 'Cartões para a minha equipa'], hint: 'Dúvidas sobre Digital Cards? Pergunte à Isabella' },
  },
  ca: {
    trust: ['Sense app', 'iPhone i Android', 'Des de 2 €/mes'],
    live: 'Demo en viu', openLive: 'Obrir la targeta demo d’en Dario', scanTitle: 'Escaneja i prova-la', scanText: 'Desa la targeta demo d’en Dario al teu telèfon en 5 segons.', tapHint: 'Toca la targeta per obrir la demo en viu', caption: 'Dario Engler · targeta demo fictícia',
    team: { name: 'Equip / Empresa', from: '10+', unit: 'targetes', price: 'Facturació anual · mateix preu per targeta', text: 'Targetes amb la mateixa imatge de marca per a tot l’equip, gestionades des d’un sol lloc.', features: ['{basic} per targeta a l’any, o {pro} amb Pro i Smart Updates', 'Actualitzacions centralitzades per a totes les targetes', 'Una sola factura consolidada per a tot l’equip'], cta: 'Parla’ns del teu equip' },
    su: { eyebrow: 'Smart Updates · Pro', title: 'Una targeta. Un nou motiu per obrir-la.', text: 'Publica un nou producte, esdeveniment o oferta i apareixerà a la targeta que els teus contactes ja han desat. Sense reimprimir, sense enllaç nou.', before: 'La targeta desada', after: 'Després d’un Smart Update', points: ['Fins a dos Smart Updates al mes amb Pro', 'L’enllaç desat sempre obre l’última versió', 'Avisos opcionals per web, correu o wallet per als contactes que els acceptin'], tab: 'Avaluació gratuïta de despeses immobiliàries', tabSub: 'Exemple de producte destacat · IIPE.exchange', openReport: 'Obrir l’avaluació gratuïta de despeses immobiliàries a IIPE.exchange' },
    faqTitle: 'Preguntes, respostes.',
    faq: [
      { q: 'Els meus contactes necessiten una app?', a: 'No. La teva targeta s’obre al navegador del telèfon amb un toc, un enllaç o un codi QR. Des d’allà poden desar el teu contacte o conservar la targeta al telèfon.' },
      { q: 'Funciona a iPhone i Android?', a: 'Sí. La targeta funciona al navegador, així que serveix igual a iPhone, Android, tauletes i ordinadors.' },
      { q: 'Com funcionen els Smart Updates?', a: 'Amb Pro pots publicar fins a dos Smart Updates al mes, com ara un nou producte, esdeveniment o anunci amb un enllaç. La novetat apareix a la teva targeta per a tothom qui l’ha desat, perquè l’enllaç desat sempre obre l’última versió. Els contactes que ho acceptin també poden rebre un avís opcional per web, correu o wallet.' },
      { q: 'Com es facturen els equips?', a: 'Els equips de 10 o més targetes es facturen anualment al mateix preu per targeta: {basic} per targeta a l’any, o {pro} amb Pro i Smart Updates, en una sola factura consolidada. Digues a la Isabella quantes targetes necessites i el nostre equip s’encarregarà de la posada en marxa.' },
      { q: 'I la privacitat i l’RGPD?', a: 'Tu decideixes què apareix a la teva targeta i pots canviar-ho o retirar-ho en qualsevol moment. Tractem les dades personals segons la nostra Política de Privacitat, i ens pots demanar accedir a les teves dades, corregir-les o eliminar-les.' },
    ],
    isabella: { opener: 'Hola, soc la Isabella, AI Ambassador d’Ovela. Pregunta’m el que vulguis sobre les Ovela Digital Cards — plans, Smart Updates o targetes per al teu equip — o explica’m què necessites i ho passo al nostre equip.', chips: ['Com funciona la targeta?', 'Comparar Basic i Pro', 'Targetes per al meu equip'], hint: 'Dubtes sobre Digital Cards? Pregunta a la Isabella' },
  },
};

/** Fills the shared annual per-card prices into team copy, so they cannot drift from the plans. */
export const withTeamPrices = (text: string) => text.replace('{basic}', `€${DIGITAL_CARD_PLANS[0].yearlyPrice}`).replace('{pro}', `€${DIGITAL_CARD_PLANS[1].yearlyPrice}`);

export const getCardShowcaseCopy = (language: string): CardShowcaseCopy =>
  cardShowcaseCopy[language.split('-')[0] as keyof typeof cardShowcaseCopy] ?? cardShowcaseCopy.en;
