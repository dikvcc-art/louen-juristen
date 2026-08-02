"use client";

import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import {
  UserCheck,
  ShieldCheck,
  MessageCircle,
  Gem,
  Clock,
  Handshake,
} from "lucide-react";

const benefits = [
  {
    icon: UserCheck,
    title: "Persoonlijke aanpak",
    description: "Ieder vraagstuk krijgt de individuele aandacht die het verdient.",
  },
  {
    icon: Handshake,
    title: "Professionele uitstraling",
    description: "Advies dat vakkundig, correct en representatief wordt overgebracht.",
  },
  {
    icon: ShieldCheck,
    title: "Betrouwbare dienstverlening",
    description: "U kunt rekenen op zorgvuldigheid en discretie in elk traject.",
  },
  {
    icon: MessageCircle,
    title: "Heldere communicatie",
    description: "Begrijpelijke uitleg, zonder onnodig juridisch jargon.",
  },
  {
    icon: Gem,
    title: "Kwaliteit",
    description: "Nauwkeurig werk, gebaseerd op grondige juridische kennis.",
  },
  {
    icon: Clock,
    title: "Snelle bereikbaarheid",
    description: "Korte lijnen en tijdige reacties wanneer u ons nodig heeft.",
  },
];

export default function WhyChoose() {
  return (
    <section id="waarom-louen" className="bg-cream py-28 md:py-36">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <SectionTitle
          eyebrow="Waarom Lou&eacute;n Juristen"
          title="Waar u op kunt vertrouwen"
          align="center"
        />

        <div className="mt-20 grid grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, i) => {
            const Icon = benefit.icon;
            return (
              <Reveal key={benefit.title} delay={(i % 3) * 0.1}>
                <div className="flex gap-5">
                  <div className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/30 text-gold">
                    <Icon size={18} strokeWidth={1.4} />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-ink">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-[0.92rem] leading-relaxed text-graphite">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
