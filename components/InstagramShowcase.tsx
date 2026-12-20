"use client";

// Instagram-etalage voor de homepage.
//
// LET OP voor Danis/Louelle: dit toont op dit moment een nette, vaste
// selectie van foto's — nog GEEN live koppeling met het Instagram-account.
// Een live koppeling ("de 6 nieuwste berichten, dagelijks automatisch
// bijgewerkt") vereist de Instagram Graph API via een Meta
// Developer-account: Louelle moet daarvoor inloggen op haar (zakelijke)
// Instagram-account en een app-koppeling goedkeuren bij Meta, waarna een
// access token hier in de omgevingsvariabelen (niet in deze broncode) kan
// worden gezet. Zodra dat er is, kan deze component worden aangesloten op
// een API-route die de laatste 6 berichten ophaalt en hier toont — de
// opmaak (6 op een rij op desktop, 2x3 op mobiel, klik opent het bericht,
// knop "Bekijk @handle") staat al klaar voor die koppeling.

import Image from "next/image";
import Reveal from "./Reveal";
import { instagramShowcase, socialLinks } from "@/lib/content";

const showcasePhotos = [
  { src: "/images/hero-blazer-ipad.jpg", alt: "Louelle Jo-Ann Boot met de LOUÉN-iPad onder de arm" },
  { src: "/images/over-louen-buiten.jpg", alt: "Louelle Jo-Ann Boot buiten met de LOUÉN-iPad" },
  { src: "/images/creators-detail.jpg", alt: "Detail van de LOUÉN-iPad met het kantoorlogo" },
  { src: "/images/particulieren-visitekaartje.jpg", alt: "Visitekaartje van Louén Juristenkantoor" },
  { src: "/images/over-mij-taart.jpg", alt: "Taart ter ere van de lancering van Louén Juristenkantoor" },
  { src: "/images/logo-wit-op-zwart.png", alt: "Logo van Louén Juristenkantoor" },
];

export default function InstagramShowcase() {
  return (
    <section className="bg-cream py-24 md:py-28">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <Reveal>
          <h2 className="text-center font-display text-2xl text-ink sm:text-3xl">
            {instagramShowcase.heading}
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-6">
            {showcasePhotos.map((photo) => (
              <a
                key={photo.src}
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden rounded-xl bg-beige"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 768px) 16vw, 45vw"
                  className="object-cover transition-transform duration-500 ease-soft group-hover:scale-105"
                />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-10 flex justify-center">
            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line px-7 py-3 text-sm text-ink transition-all duration-300 ease-soft hover:border-gold hover:text-gold"
            >
              {instagramShowcase.button}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
