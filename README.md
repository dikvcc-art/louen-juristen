# Lou&eacute;n Juristen &mdash; Website

Volledig unieke, premium website gebouwd met Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion en Lucide React Icons.

## Starten

```bash
npm install
npm run dev
```

Open daarna [http://localhost:3000](http://localhost:3000).

## Deployen op Vercel

1. Push deze map naar een Git-repository (GitHub, GitLab of Bitbucket).
2. Ga naar [vercel.com](https://vercel.com) &rarr; **Add New Project** &rarr; selecteer de repository.
3. Vercel herkent automatisch Next.js. Klik op **Deploy**.
4. Klaar &mdash; geen extra configuratie nodig.

Wil je zonder Git deployen? Installeer de Vercel CLI (`npm i -g vercel`) en run `vercel` in deze map.

## Structuur

```
app/
  layout.tsx      -> fonts, metadata, SEO/Open Graph
  page.tsx        -> zet alle secties samen
  globals.css      -> basisstijlen + signature scroll-animatie
components/
  Navbar.tsx      -> sticky navbar met scroll-blur en mobiel menu
  Hero.tsx        -> fullscreen hero
  About.tsx       -> introductiesectie met placeholder tekst/afbeelding
  Services.tsx    -> dienstenkaarten (makkelijk aan te passen)
  WhyChoose.tsx   -> voordelen sectie
  Contact.tsx     -> contactsectie (WhatsApp / e-mail / Instagram)
  Footer.tsx      -> minimalistische footer
  Reveal.tsx      -> herbruikbare scroll-reveal animatie
  SectionTitle.tsx-> titel met de "goud-lijn" signature animatie
```

## Wat je later zelf makkelijk aanpast

- **Diensten**: open `components/Services.tsx` en pas de `services`-array
  bovenaan het bestand aan (titel, beschrijving, icoon).
- **Contactgegevens**: open `components/Contact.tsx` en pas de
  `contactMethods`-array aan (WhatsApp-nummer, e-mailadres, Instagram-link).
- **Teksten**: alle placeholdertekst staat gemarkeerd met `[Placeholder]` in
  `About.tsx` en `Services.tsx`.
- **Afbeeldingen**: de placeholderafbeelding in `About.tsx` is nu een
  gestileerd vlak. Vervang dit door een `<Image>` van `next/image` zodra je
  echte foto's van de klant hebt, bijvoorbeeld:

  ```tsx
  import Image from "next/image";
  <Image src="/foto-kantoor.jpg" alt="Louén Juristen" fill className="object-cover" />
  ```

  Plaats de foto dan in de map `public/`.
- **Logo**: op dit moment is het logo tekstueel (`Lou\u00e9n Juristen` in
  Playfair Display). Heb je een beeldmerk/logo-bestand? Plaats het in
  `public/` en vervang de tekst in `Navbar.tsx` en `Hero.tsx` door een
  `<Image>`-component.
- **Kleuren**: het volledige kleurenpalet staat gedefinieerd in
  `tailwind.config.ts` onder `theme.extend.colors` (cream, beige, ink,
  graphite, gold).
- **Open Graph-afbeelding**: voeg een bestand `og-image.jpg` (1200&times;630)
  toe aan `public/` zodra je die hebt &mdash; deze wordt al door
  `app/layout.tsx` aangeroepen.

## Technische opmerkingen

- Alle animaties respecteren `prefers-reduced-motion`.
- Toetsenbordfocus is zichtbaar gestyled voor toegankelijkheid.
- De site is volledig responsive (mobiel, tablet, desktop).
- Metadata, Open Graph en semantische HTML-structuur zijn al ingesteld in
  `app/layout.tsx`.
