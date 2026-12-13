// About page copy, shared by the page and the static prerender so the first
// HTML a crawler reads matches the hydrated page in every language.
export interface AboutCopy {
  eyebrow: string; headline: string; intro: string;
  whyTitle: string; whyText: string;
  focusTitle: string; focus: ReadonlyArray<readonly [string, string]>;
  ecoTitle: string; ecoBefore: string; ecoAfter: string;
  baseTitle: string; baseText: string;
  seoTitle: string;
}
export const IIPE_LINK_LABEL = 'iipe.exchange';
export const aboutCopy: Record<'en' | 'es' | 'fr' | 'de' | 'pt' | 'ca', AboutCopy> = {
  en: {
    eyebrow: 'About Ovela Interactive',
    headline: 'Modernizing how professionals and teams share who they are.',
    intro: 'Ovela Interactive is an Andorra-based digital product company dedicated to building smarter, cleaner digital business cards for professionals, founders, and modern teams.',
    whyTitle: 'Why We Built Ovela Digital Cards',
    whyText: 'Paper business cards get lost, go out of date the moment a title or phone number changes, and offer zero visibility after a handshake. We built Ovela Digital Cards to replace static print cards with a fast, browser-based digital identity that stays current, works on any smartphone without an app download, and turns everyday introductions into lasting connections.',
    focusTitle: 'What We Focus On',
    focus: [
      ['Instant First Impressions', 'Share your contact details, links, portfolio, and direct actions in a single tap or scan—no apps required for the person receiving your card.'],
      ['Always Up to Date', 'Update your role, company details, or links once and every card you have ever shared reflects the change immediately.'],
      ['Built for Individuals & Teams', 'Whether you are an independent consultant or rolling out consistent branded cards across an entire team, setup stays simple and centrally managed.'],
      ['Privacy & Control First', 'You decide what information appears on your card and can update or unpublish details at any time.'],
    ],
    ecoTitle: 'Our Ecosystem: iipe.exchange',
    ecoBefore: 'Alongside Ovela Digital Cards, our team created and operates ',
    ecoAfter: '—an independent property intelligence platform built to help buyers and investors evaluate real estate opportunities with clearer data. While iipe.exchange runs on its own dedicated platform and domain, it reflects the same core standard behind everything we build at Ovela: turning complex, static information into fast, usable digital tools.',
    baseTitle: 'Based in Andorra, Built for Global Networking',
    baseText: 'Operating from Andorra, we design for professionals and businesses across Europe and worldwide who want a reliable, refined digital business card that works effortlessly at meetings, conferences, and client introductions.',
    seoTitle: 'About Ovela Interactive | Ovela Digital Cards',
  },
  es: {
    eyebrow: 'Sobre Ovela Interactive',
    headline: 'Modernizamos la forma en que profesionales y equipos comparten quiénes son.',
    intro: 'Ovela Interactive es una empresa de productos digitales con sede en Andorra, dedicada a crear tarjetas de visita digitales más inteligentes y limpias para profesionales, fundadores y equipos modernos.',
    whyTitle: 'Por qué creamos Ovela Digital Cards',
    whyText: 'Las tarjetas de papel se pierden, quedan desactualizadas en cuanto cambia un cargo o un número de teléfono y no ofrecen ninguna visibilidad después del apretón de manos. Creamos Ovela Digital Cards para sustituir las tarjetas impresas estáticas por una identidad digital rápida, basada en el navegador, que se mantiene al día, funciona en cualquier smartphone sin descargar una app y convierte las presentaciones cotidianas en conexiones duraderas.',
    focusTitle: 'En qué nos centramos',
    focus: [
      ['Primeras impresiones al instante', 'Comparte tus datos de contacto, enlaces, portfolio y acciones directas con un solo toque o escaneo, sin que la persona que recibe tu tarjeta necesite ninguna app.'],
      ['Siempre actualizada', 'Actualiza tu cargo, los datos de tu empresa o tus enlaces una sola vez y todas las tarjetas que hayas compartido reflejarán el cambio de inmediato.'],
      ['Para profesionales y equipos', 'Tanto si eres consultor independiente como si despliegas tarjetas de marca coherentes para todo un equipo, la configuración sigue siendo sencilla y se gestiona de forma centralizada.'],
      ['Privacidad y control ante todo', 'Tú decides qué información aparece en tu tarjeta y puedes actualizarla o dejar de publicarla en cualquier momento.'],
    ],
    ecoTitle: 'Nuestro ecosistema: iipe.exchange',
    ecoBefore: 'Junto a Ovela Digital Cards, nuestro equipo creó y gestiona ',
    ecoAfter: ', una plataforma independiente de inteligencia inmobiliaria creada para ayudar a compradores e inversores a evaluar oportunidades inmobiliarias con datos más claros. Aunque iipe.exchange funciona en su propia plataforma y dominio, refleja el mismo estándar que guía todo lo que creamos en Ovela: convertir información compleja y estática en herramientas digitales rápidas y útiles.',
    baseTitle: 'Con sede en Andorra, pensada para el networking global',
    baseText: 'Desde Andorra, diseñamos para profesionales y empresas de toda Europa y del mundo que quieren una tarjeta de visita digital fiable y cuidada, que funcione sin esfuerzo en reuniones, conferencias y presentaciones con clientes.',
    seoTitle: 'Sobre Ovela Interactive | Ovela Digital Cards',
  },
  fr: {
    eyebrow: 'À propos d’Ovela Interactive',
    headline: 'Nous modernisons la façon dont les professionnels et les équipes se présentent.',
    intro: 'Ovela Interactive est une entreprise de produits numériques basée en Andorre, qui conçoit des cartes de visite numériques plus intelligentes et plus épurées pour les professionnels, les fondateurs et les équipes modernes.',
    whyTitle: 'Pourquoi nous avons créé Ovela Digital Cards',
    whyText: 'Les cartes de visite papier se perdent, deviennent obsolètes dès qu’un titre ou un numéro de téléphone change et n’offrent aucune visibilité après la poignée de main. Nous avons créé Ovela Digital Cards pour remplacer les cartes imprimées statiques par une identité numérique rapide, accessible depuis le navigateur, qui reste à jour, fonctionne sur n’importe quel smartphone sans téléchargement d’application et transforme chaque rencontre en relation durable.',
    focusTitle: 'Nos priorités',
    focus: [
      ['Une première impression immédiate', 'Partagez vos coordonnées, vos liens, votre portfolio et vos actions directes d’un simple geste ou d’un scan, sans aucune application pour la personne qui reçoit votre carte.'],
      ['Toujours à jour', 'Modifiez une seule fois votre fonction, les informations de votre entreprise ou vos liens : toutes les cartes que vous avez partagées reflètent immédiatement le changement.'],
      ['Pour les indépendants et les équipes', 'Que vous soyez consultant indépendant ou que vous déployiez des cartes à l’image de votre marque pour toute une équipe, la mise en place reste simple et gérée de façon centralisée.'],
      ['Confidentialité et contrôle avant tout', 'Vous décidez des informations qui figurent sur votre carte et pouvez les modifier ou les retirer à tout moment.'],
    ],
    ecoTitle: 'Notre écosystème : iipe.exchange',
    ecoBefore: 'Aux côtés d’Ovela Digital Cards, notre équipe a créé et exploite ',
    ecoAfter: ', une plateforme indépendante d’intelligence immobilière conçue pour aider les acheteurs et les investisseurs à évaluer les opportunités immobilières avec des données plus claires. Si iipe.exchange fonctionne sur sa propre plateforme et son propre domaine, elle reflète la même exigence que tout ce que nous créons chez Ovela : transformer une information complexe et statique en outils numériques rapides et utiles.',
    baseTitle: 'Basés en Andorre, pensés pour le networking mondial',
    baseText: 'Depuis l’Andorre, nous concevons pour les professionnels et les entreprises d’Europe et du monde entier qui veulent une carte de visite numérique fiable et soignée, efficace en réunion, en conférence et lors des présentations clients.',
    seoTitle: 'À propos d’Ovela Interactive | Ovela Digital Cards',
  },
  de: {
    eyebrow: 'Über Ovela Interactive',
    headline: 'Wir modernisieren, wie Fachleute und Teams zeigen, wer sie sind.',
    intro: 'Ovela Interactive ist ein Unternehmen für digitale Produkte mit Sitz in Andorra, das intelligentere, klarere digitale Visitenkarten für Fachleute, Gründer und moderne Teams entwickelt.',
    whyTitle: 'Warum wir Ovela Digital Cards entwickelt haben',
    whyText: 'Visitenkarten aus Papier gehen verloren, sind veraltet, sobald sich ein Titel oder eine Telefonnummer ändert, und bieten nach dem Händedruck keinerlei Einblick. Wir haben Ovela Digital Cards entwickelt, um statische gedruckte Karten durch eine schnelle, browserbasierte digitale Identität zu ersetzen, die aktuell bleibt, auf jedem Smartphone ohne App-Download funktioniert und alltägliche Begegnungen in dauerhafte Verbindungen verwandelt.',
    focusTitle: 'Worauf wir uns konzentrieren',
    focus: [
      ['Sofort ein guter erster Eindruck', 'Teilen Sie Kontaktdaten, Links, Portfolio und direkte Aktionen mit einem Tippen oder Scan – die Person, die Ihre Karte erhält, braucht keine App.'],
      ['Immer aktuell', 'Ändern Sie Ihre Position, Unternehmensdaten oder Links einmal, und jede Karte, die Sie je geteilt haben, zeigt die Änderung sofort.'],
      ['Für Einzelpersonen und Teams', 'Ob selbstständige Beraterin oder einheitliche Markenkarten für ein ganzes Team: Die Einrichtung bleibt einfach und wird zentral verwaltet.'],
      ['Datenschutz und Kontrolle zuerst', 'Sie entscheiden, welche Informationen auf Ihrer Karte erscheinen, und können Angaben jederzeit aktualisieren oder zurückziehen.'],
    ],
    ecoTitle: 'Unser Ökosystem: iipe.exchange',
    ecoBefore: 'Neben Ovela Digital Cards hat unser Team ',
    ecoAfter: ' geschaffen und betreibt es – eine unabhängige Plattform für Immobilienintelligenz, die Käufern und Investoren hilft, Immobilienchancen anhand klarerer Daten zu bewerten. iipe.exchange läuft auf einer eigenen Plattform und Domain, folgt aber demselben Anspruch wie alles, was wir bei Ovela entwickeln: komplexe, statische Informationen in schnelle, nutzbare digitale Werkzeuge zu verwandeln.',
    baseTitle: 'Sitz in Andorra, gemacht für weltweites Networking',
    baseText: 'Von Andorra aus entwickeln wir für Fachleute und Unternehmen in Europa und weltweit, die eine zuverlässige, hochwertige digitale Visitenkarte wünschen, die bei Meetings, Konferenzen und Kundenterminen mühelos funktioniert.',
    seoTitle: 'Über Ovela Interactive | Ovela Digital Cards',
  },
  pt: {
    eyebrow: 'Sobre a Ovela Interactive',
    headline: 'Modernizamos a forma como profissionais e equipas partilham quem são.',
    intro: 'A Ovela Interactive é uma empresa de produtos digitais sediada em Andorra, dedicada a criar cartões de visita digitais mais inteligentes e limpos para profissionais, fundadores e equipas modernas.',
    whyTitle: 'Porque criámos os Ovela Digital Cards',
    whyText: 'Os cartões de visita em papel perdem-se, ficam desatualizados assim que muda um cargo ou um número de telefone e não oferecem qualquer visibilidade depois do aperto de mão. Criámos os Ovela Digital Cards para substituir os cartões impressos estáticos por uma identidade digital rápida, baseada no navegador, que se mantém atual, funciona em qualquer smartphone sem descarregar uma app e transforma apresentações do dia a dia em ligações duradouras.',
    focusTitle: 'Onde nos focamos',
    focus: [
      ['Primeiras impressões imediatas', 'Partilhe os seus contactos, ligações, portefólio e ações diretas com um único toque ou leitura — sem que a pessoa que recebe o cartão precise de qualquer app.'],
      ['Sempre atualizado', 'Atualize o seu cargo, os dados da empresa ou as ligações uma única vez e todos os cartões que já partilhou refletem a alteração de imediato.'],
      ['Para profissionais e equipas', 'Quer seja consultor independente, quer esteja a implementar cartões de marca coerentes para toda uma equipa, a configuração mantém-se simples e gerida de forma centralizada.'],
      ['Privacidade e controlo em primeiro lugar', 'É você quem decide que informação aparece no cartão e pode atualizá-la ou deixar de a publicar a qualquer momento.'],
    ],
    ecoTitle: 'O nosso ecossistema: iipe.exchange',
    ecoBefore: 'A par dos Ovela Digital Cards, a nossa equipa criou e gere a ',
    ecoAfter: ' — uma plataforma independente de inteligência imobiliária criada para ajudar compradores e investidores a avaliar oportunidades imobiliárias com dados mais claros. Embora a iipe.exchange funcione na sua própria plataforma e domínio, reflete o mesmo padrão de tudo o que criamos na Ovela: transformar informação complexa e estática em ferramentas digitais rápidas e úteis.',
    baseTitle: 'Sediada em Andorra, pensada para o networking global',
    baseText: 'A partir de Andorra, criamos para profissionais e empresas de toda a Europa e do mundo que querem um cartão de visita digital fiável e cuidado, que funcione sem esforço em reuniões, conferências e apresentações a clientes.',
    seoTitle: 'Sobre a Ovela Interactive | Ovela Digital Cards',
  },
  ca: {
    eyebrow: 'Sobre Ovela Interactive',
    headline: 'Modernitzem la manera com professionals i equips comparteixen qui són.',
    intro: 'Ovela Interactive és una empresa de productes digitals amb seu a Andorra, dedicada a crear targetes de visita digitals més intel·ligents i netes per a professionals, fundadors i equips moderns.',
    whyTitle: 'Per què vam crear Ovela Digital Cards',
    whyText: 'Les targetes de paper es perden, queden desactualitzades tan bon punt canvia un càrrec o un número de telèfon i no ofereixen cap visibilitat després de l’encaixada de mans. Vam crear Ovela Digital Cards per substituir les targetes impreses estàtiques per una identitat digital ràpida, basada en el navegador, que es manté al dia, funciona en qualsevol smartphone sense descarregar cap app i converteix les presentacions quotidianes en connexions duradores.',
    focusTitle: 'En què ens centrem',
    focus: [
      ['Primeres impressions a l’instant', 'Comparteix les teves dades de contacte, enllaços, portfolio i accions directes amb un sol toc o escaneig, sense que la persona que rep la targeta necessiti cap app.'],
      ['Sempre actualitzada', 'Actualitza el teu càrrec, les dades de l’empresa o els enllaços una sola vegada i totes les targetes que hagis compartit reflectiran el canvi immediatament.'],
      ['Per a professionals i equips', 'Tant si ets consultor independent com si desplegues targetes de marca coherents per a tot un equip, la configuració continua sent senzilla i es gestiona de manera centralitzada.'],
      ['Privacitat i control abans de tot', 'Tu decideixes quina informació apareix a la teva targeta i pots actualitzar-la o deixar de publicar-la en qualsevol moment.'],
    ],
    ecoTitle: 'El nostre ecosistema: iipe.exchange',
    ecoBefore: 'Al costat d’Ovela Digital Cards, el nostre equip va crear i gestiona ',
    ecoAfter: ', una plataforma independent d’intel·ligència immobiliària creada per ajudar compradors i inversors a avaluar oportunitats immobiliàries amb dades més clares. Tot i que iipe.exchange funciona en la seva pròpia plataforma i domini, reflecteix el mateix estàndard que guia tot el que creem a Ovela: convertir informació complexa i estàtica en eines digitals ràpides i útils.',
    baseTitle: 'Amb seu a Andorra, pensada per al networking global',
    baseText: 'Des d’Andorra, dissenyem per a professionals i empreses d’arreu d’Europa i del món que volen una targeta de visita digital fiable i acurada, que funcioni sense esforç en reunions, conferències i presentacions amb clients.',
    seoTitle: 'Sobre Ovela Interactive | Ovela Digital Cards',
  },
};
export const getAboutCopy = (language: string) => aboutCopy[language.split('-')[0] as keyof typeof aboutCopy] ?? aboutCopy.en;
