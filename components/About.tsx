"use client";

import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import { Scale } from "lucide-react";

export default function About() {
  return (
    <section id="over-ons" className="bg-cream py-28 md:py-36">
      <div className="mx-auto grid max-w-content grid-cols-1 gap-16 px-6 md:grid-cols-2 md:gap-20 md:px-10">
        <Reveal className="order-2 md:order-1 flex flex-col justify-center">
          <SectionTitle eyebrow="Over ons" title="Wie wij zijn" />
          <div className="mt-12 space-y-5 text-graphite leading-relaxed">
            <p>
              [Placeholdertekst] Lou&eacute;n Juristen staat voor juridische
              dienstverlening die verder gaat dan alleen advies. Wij nemen de
              tijd om uw situatie volledig te begrijpen, zodat u weloverwogen
              beslissingen kunt nemen &mdash; met een helder plan en zonder
              onnodige juridische taal.
            </p>
            <p>
              [Placeholdertekst] Deze introductietekst wordt later vervangen
              door de definitieve tekst van de klant. Hier komt informatie
              over de achtergrond, werkwijze en visie van Lou&eacute;n
              Juristen.
            </p>
          </div>

          <div className="mt-10 flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold">
              <Scale size={18} strokeWidth={1.4} />
            </div>
            <p className="font-display text-lg italic text-ink/80">
              Zorgvuldig. Persoonlijk. Betrouwbaar.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="order-1 md:order-2">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-beige shadow-card">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,#EDE6DA_0%,#E1D7C4_45%,#DCD3C4_100%)]" />
            <div className="absolute inset-0 grain" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="eyebrow text-graphite/50">
                Placeholderafbeelding
              </span>
            </div>
            <div className="pointer-events-none absolute -bottom-6 -left-6 h-40 w-40 rounded-full border border-gold/25" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
