// ---------------------------------------------------------------------------
// Alle website-teksten op één plek. Pas hier de inhoud aan; de pagina's
// halen alles automatisch uit dit bestand. Teksten met [vierkante haken]
// zijn placeholders en moeten later vervangen worden.
// ---------------------------------------------------------------------------

export const siteName = "Louén Juristenkantoor";

// Bedrijfsgegevens — op één plek, zodat ze overal (footer, juridische
// pagina's, metadata) consistent zijn.
export const company = {
  naam: "LOUÉN Juristenkantoor",
  eigenaar: "Louelle Jo-Ann Boot",
  adres: "Sportlaan 61, 3135 GS Vlaardingen",
  kvkNummer: "42122671",
  btwNummer: "NL005511949B78",
  email: "info@louenjuristen.nl",
  telefoon: "+31 6 38970314",
  instagramHandle: "@louen.juristen",
  website: "www.louenjuristen.nl",
};

// Alle navigatielinks (wordt gebruikt in het mobiele menu, waar Home en
// Contact wél blijven staan).
export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Diensten", href: "/diensten" },
  { label: "Voor particulieren", href: "/voor-particulieren" },
  { label: "Voor ondernemers", href: "/voor-ondernemers" },
  { label: "Voor creators", href: "/voor-creators" },
  { label: "Tarieven", href: "/tarieven" },
  { label: "Over mij", href: "/over-mij" },
  { label: "Contact", href: "/contact" },
];

// Desktop-menubalk: Home en Contact staan hier niet in (logo linkt al naar
// Home, en "Neem contact op" is de aparte knop ernaast).
export const desktopNavLinks = navLinks.filter(
  (link) => link.href !== "/" && link.href !== "/contact"
);

export const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Diensten", href: "/diensten" },
  { label: "Voor particulieren", href: "/voor-particulieren" },
  { label: "Voor ondernemers", href: "/voor-ondernemers" },
  { label: "Voor creators", href: "/voor-creators" },
  { label: "Tarieven", href: "/tarieven" },
  { label: "Werkwijze", href: "/#werkwijze" },
  { label: "Over mij", href: "/over-mij" },
  { label: "Contact", href: "/contact" },
];

export const legalLinks = [
  { label: "Algemene Voorwaarden", href: "/algemene-voorwaarden" },
  { label: "Privacyverklaring", href: "/privacyverklaring" },
  { label: "Cookieverklaring", href: "/cookieverklaring" },
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Klachtenregeling", href: "/klachtenregeling" },
];

export const hero = {
  eyebrow: "Juridisch advies · Vlaardingen en regio Rotterdam",
  title: "Juridische ondersteuning met een persoonlijke aanpak",
  subtitle:
    "Heldere juridische oplossingen voor particulieren, ondernemers en creators.",
  intro:
    "Juridische hulp hoeft niet ingewikkeld te zijn. Ik neem de tijd voor jouw situatie, leg in gewone taal uit wat je mogelijkheden zijn en spreek de kosten vooraf met je af.",
  tagline: "Persoonlijk. Betrokken. Deskundig.",
};

export const whyChoosePoints = [
  "Persoonlijke begeleiding van begin tot eind",
  "Heldere communicatie zonder ingewikkeld juridisch taalgebruik",
  "Voor particulieren, ondernemers en creators",
  "Transparante tarieven en duidelijke afspraken",
  "Snelle en betrokken dienstverlening",
  "Praktische oplossingen die aansluiten bij jouw situatie",
];

export const servicesParticulieren = [
  "Juridisch advies",
  "Opstellen en beoordelen van brieven",
  "Bezwaar- en klachtprocedures",
  "Arbeidsrecht",
  "Huurrecht",
  "Consumentenrecht",
  "Contractcontrole",
  "Incasso en betalingsgeschillen",
];

export const servicesOndernemers = [
  "Juridisch advies",
  "Algemene voorwaarden",
  "Contracten opstellen en beoordelen",
  "Klachtenafhandeling",
  "Ondersteuning bij correspondentie",
  "Incassotrajecten",
  "Juridische ondersteuning op afstand",
  "Personeel",
];

export const servicesCreators = [
  "Samenwerkingscontract controleren",
  "Eigen overeenkomst",
  "Gebruik van jouw content",
  "Exclusiviteit",
  "Onbetaalde facturen",
  "Content zonder toestemming gebruikt",
  "Reclameregels",
  "Management en bureaus",
];

export const aboutText = {
  paragraphs: [
    "Mijn naam is Louelle Jo-Ann Boot, oprichtster van Louén Juristenkantoor.",
    "Met ervaring binnen de juridische praktijk, waaronder werkzaamheden bij een advocatenkantoor, de Rechtbank Rotterdam en het Hof van Discipline, help ik particulieren, ondernemers en creators bij uiteenlopende juridische vraagstukken. Mijn werkwijze kenmerkt zich door betrokkenheid, duidelijke communicatie en een praktische aanpak. Ik vind het belangrijk dat cliënten zich gehoord voelen en precies weten waar zij aan toe zijn.",
    "Juridische ondersteuning moet toegankelijk zijn. Daarom neem ik de tijd om jouw situatie zorgvuldig te bekijken en samen te zoeken naar een passende oplossing.",
  ],
  // Tekst voor de tekst-only sectie "Mijn aanpak" op de homepage (geen foto).
  aanpak:
    "Juridische ondersteuning moet toegankelijk zijn. Daarom neem ik de tijd om jouw situatie zorgvuldig te bekijken en samen te zoeken naar een passende oplossing.",
};

export const workSteps = [
  {
    number: "1",
    title: "Kennismaking",
    description: "Neem vrijblijvend contact op om jouw situatie te bespreken.",
  },
  {
    number: "2",
    title: "Beoordeling",
    description: "Ik bekijk je vraag en bespreek de juridische mogelijkheden met je.",
  },
  {
    number: "3",
    title: "Duidelijke prijsafspraak",
    description: "Je weet vooraf waar je aan toe bent.",
  },
  {
    number: "4",
    title: "Uitvoering",
    description: "Ik ga aan de slag en houd je op de hoogte.",
  },
  {
    number: "5",
    title: "Afronding",
    description: "Je ontvangt een duidelijk advies of de afgesproken juridische ondersteuning.",
  },
];

export const cta = {
  title: "Klaar om de volgende stap te zetten?",
  text: "Heb je een juridische vraag, als particulier, ondernemer of creator? Neem gerust contact op. Ik denk graag met je mee.",
  button: "Neem contact op",
};

export const contactMethods = [
  { label: "WhatsApp", value: "+31 6 38970314" },
  { label: "Instagram", value: "@louen.juristen" },
  { label: "LinkedIn", value: "Louelle Jo-Ann Boot" },
  { label: "E-mail", value: "info@louenjuristen.nl" },
];

export const socialLinks = {
  instagram: "https://www.instagram.com/louen.juristen/",
  linkedin: "https://www.linkedin.com/in/louelleboot/",
};

// LET OP: onderstaande dienstomschrijvingen voor particulieren/ondernemers
// zijn deels door AI geschreven, algemene concept-teksten — geen juridisch
// gecontroleerde inhoud. Laat deze door Louelle nalezen/aanpassen.
// De omschrijvingen bij "servicesCreators" zijn wél letterlijk door de
// klant aangeleverd.
export const serviceDescriptions: Record<string, string> = {
  "Juridisch advies":
    "Heldere uitleg van de juridische situatie en de mogelijke vervolgstappen, afgestemd op jouw onderneming.",
  "Opstellen en beoordelen van brieven":
    "Zorgvuldig opgestelde of grondig gecontroleerde brieven, zodat je boodschap juridisch correct en begrijpelijk overkomt.",
  "Bezwaar- en klachtprocedures":
    "Begeleiding bij het indienen van bezwaar of een klacht, met aandacht voor termijnen en een heldere onderbouwing.",
  "Arbeidsrecht":
    "Ondersteuning bij vraagstukken rondom je arbeidsovereenkomst, ontslag of geschillen met je werkgever.",
  "Huurrecht":
    "Advies over huurcontracten, huurbescherming en geschillen tussen huurder en verhuurder.",
  "Consumentenrecht":
    "Hulp bij geschillen over aankopen, garanties of leveringen die niet volgens afspraak verlopen.",
  "Contractcontrole":
    "Een grondige controle van je contract, zodat je precies weet waar je aan toe bent voordat je tekent.",
  "Incasso en betalingsgeschillen":
    "Ondersteuning bij het innen van openstaande vorderingen of het oplossen van betalingsgeschillen.",
  "Algemene voorwaarden":
    "Op maat gemaakte of gecontroleerde algemene voorwaarden die aansluiten bij jouw bedrijfsvoering.",
  "Contracten opstellen en beoordelen":
    "Heldere contracten voor samenwerkingen, leveringen of opdrachten.",
  "Klachtenafhandeling":
    "Ondersteuning bij het zorgvuldig en professioneel afhandelen van klachten van klanten of partners.",
  "Ondersteuning bij correspondentie":
    "Juridisch correcte en heldere correspondentie namens jouw onderneming.",
  "Incassotrajecten":
    "Begeleiding bij het incasseren van openstaande facturen, van eerste aanmaning tot afhandeling.",
  "Juridische ondersteuning op afstand":
    "Flexibele juridische ondersteuning, ook wanneer persoonlijk contact niet nodig of mogelijk is.",
  "Personeel":
    "Hulp bij arbeidsovereenkomsten, waarschuwingen, huisregels en werkafspraken, bijvoorbeeld in de horeca.",
  // Creators — letterlijk aangeleverde tekst van de klant.
  "Samenwerkingscontract controleren":
    "Ik lees het contract van het merk of bureau en leg uit waar je aan vastzit, voordat je tekent.",
  "Eigen overeenkomst":
    "Een overeenkomst die je zelf naar opdrachtgevers stuurt, met duidelijke afspraken over vergoeding, planning en correctierondes.",
  "Gebruik van jouw content":
    "Afspraken over waar, hoe lang en waarvoor een merk jouw foto's en video's mag gebruiken, ook in advertenties.",
  "Exclusiviteit":
    "Beoordelen of een exclusiviteitsafspraak redelijk is en welke andere samenwerkingen je daardoor misloopt.",
  "Onbetaalde facturen":
    "Van herinnering en aanmaning tot een incassotraject.",
  "Content zonder toestemming gebruikt":
    "Een brief aan degene die jouw beeld of video zonder toestemming gebruikt.",
  "Reclameregels":
    "Uitleg over wat je bij een samenwerking, gift of kortingscode moet vermelden.",
  "Management en bureaus":
    "Controle van je contract met een manager of bureau: commissie, looptijd en opzeggen.",
};

// Vul hier het echte WhatsApp-nummer in (internationaal formaat, zonder + of
// 00, bv. "31612345678"). Dit is alleen nog voor de zwevende groene
// WhatsApp-knop rechtsonder — alle "Neem contact op"-knoppen linken naar de
// contactpagina (zie contactHref hieronder).
export const whatsappNumber = "31638970314";

// Alle "Neem contact op"-knoppen op de site linken naar de contactpagina.
export const contactHref = "/contact";

export const pricingPackagesOndernemers = [
  {
    name: "Start",
    accent: "bronze" as const,
    price: "€195,-",
    period: "2 uur (excl. btw)",
    description: "Voor ondernemers die af en toe juridische ondersteuning nodig hebben.",
    features: [
      "Vrij te besteden aan alle juridische werkzaamheden",
      "Geldig gedurende 3 maanden",
      "Extra uren: €99 per uur",
    ],
  },
  {
    name: "Groeipakket",
    accent: "silver" as const,
    price: "€475,-",
    period: "5 uur (excl. btw)",
    description: "Voor ondernemers die regelmatig juridisch advies nodig hebben.",
    features: [
      "Vrij te besteden aan alle juridische werkzaamheden",
      "Geldig gedurende 3 maanden",
      "Extra uren: €99 per uur",
    ],
  },
  {
    name: "Premium",
    accent: "gold" as const,
    price: "€900,-",
    period: "10 uur (excl. btw)",
    description: "Voor ondernemers die behoefte hebben aan een vaste juridische sparringpartner.",
    features: [
      "Vrij te besteden aan alle juridische werkzaamheden",
      "Prioriteit bij nieuwe opdrachten",
      "Geldig gedurende 3 maanden",
      "Extra uren: €99 per uur",
    ],
  },
];

export const hourlyRate = {
  title: "Losse dienstverlening",
  label: "Uurtarief",
  price: "€99,- per uur (excl. btw)",
  description:
    "Voor werkzaamheden die niet binnen een pakket vallen of wanneer je liever geen pakket afneemt.",
};

export const pricingClosing =
  "De uren zijn uitsluitend te besteden aan juridische werkzaamheden van Louén Juristenkantoor. Niet gebruikte uren vervallen na drie maanden en worden niet gerestitueerd. Werkzaamheden worden naar rato van de bestede tijd geregistreerd. Extra uren worden in rekening gebracht tegen het reguliere uurtarief van €99 per uur.";

// Tarieven voor particulieren: enkel uurtarief, geen pakketten.
export const pricingParticulieren = {
  priceExcl: "€99",
  priceIncl: "€119,79",
  description:
    "Exclusief 21% btw. Vooraf krijg je een duidelijke prijsafspraak.",
};

// Tarieven voor creators: vier vaste kaarten.
export const pricingPackagesCreators = [
  {
    name: "Check",
    accent: "neutral" as const,
    priceExcl: "€125",
    priceIncl: "€151,25",
    description:
      "Controle van één samenwerkingscontract tot 10 pagina's, met uitleg in gewone taal en voorstellen voor aanpassing.",
  },
  {
    name: "Basis",
    accent: "neutral" as const,
    priceExcl: "€395",
    priceIncl: "€477,95",
    description:
      "Een eigen overeenkomst op maat voor je samenwerkingen, inclusief afspraken over het gebruik van je content en één aanpassingsronde.",
  },
  {
    name: "Compleet",
    accent: "gold" as const,
    priceExcl: "€595",
    priceIncl: "€719,95",
    description:
      "Pakket Basis plus twee keer een Check, te gebruiken binnen 3 maanden.",
  },
  {
    name: "Aanmaning",
    accent: "neutral" as const,
    priceExcl: "€75",
    priceIncl: "€90,75",
    description: "Brief aan een merk of bureau dat je factuur niet betaalt.",
  },
];

export const pricingCreatorsClosing =
  "Langere contracten en onderhandelingen met het merk gaan op basis van €99 per uur, exclusief btw. Je krijgt vooraf een prijs.";

export const pricingNote =
  "Vooraf worden duidelijke afspraken gemaakt over de werkzaamheden en de kosten.";

export const placeholderCopy = "[Definitieve toelichting volgt]";
export const placeholderPricing = "[Definitieve tarieven volgen]";
export const placeholderLegal = "[Definitieve juridische tekst volgt]";

export const footerTagline =
  "Persoonlijke juridische ondersteuning voor particulieren, ondernemers en creators.";

export const copyrightText = "© 2027 Louén Juristenkantoor. Alle rechten voorbehouden.";

// Instagram-etalage op de homepage. Zolang er geen live koppeling met de
// Instagram Graph API is (zie components/InstagramShowcase.tsx), tonen we
// een nette, statische selectie van foto's als nette tussenoplossing.
export const instagramShowcase = {
  heading: "Volg LOUÉN op Instagram",
  button: "Bekijk @louen.juristen",
  handle: company.instagramHandle,
};
