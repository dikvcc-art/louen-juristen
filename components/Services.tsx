"use client";

import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import { Briefcase, FileText, Scale3d } from "lucide-react";

// Pas onderstaande array aan om diensten te wijzigen, toe te voegen of te verwijderen.
const services = [
  {
    icon: Briefcase,
    title: "Dienst 1",
    description:
      "[Placeholder] Korte omschrijving van deze dienst. Wordt later vervangen door de definitieve tekst.",
  },
  {
    icon: FileText,
    title: "Dienst 2",
    description:
      "[Placeholder] Korte omschrijving van deze dienst. Wordt later vervangen door de definitieve tekst.",
  },
  {
    icon: Scale3d,
    title: "Dienst 3",
    description:
      "[Placeholder] Korte omschrijving van deze dienst. Wordt later vervangen door de definitieve tekst.",
  },
];

export default function Services() {
  return (
    <section id="diensten" className="bg-beige/60 py-28 md:py-36">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <SectionTitle
          eyebrow="Diensten"
          title="Waarmee wij u kunnen helpen"
          align="center"
        />

        <div className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={i * 0.12}>
                <div className="group h-full rounded-3xl border border-line bg-cream p-10 shadow-card transition-all duration-500 ease-soft hover:-translate-y-1.5 hover:shadow-soft">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-beige text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-cream">
                    <Icon size={22} strokeWidth={1.4} />
                  </div>
                  <h3 className="mt-8 font-display text-2xl text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-graphite">
                    {service.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
