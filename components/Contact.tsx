"use client";

import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import { Mail, MessageCircle, Instagram, ArrowUpRight } from "lucide-react";

// Vervang onderstaande placeholders door de definitieve contactgegevens.
const contactMethods = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+31 6 00 00 00 00",
    href: "https://wa.me/31600000000",
  },
  {
    icon: Mail,
    label: "E-mail",
    value: "info@louenjuristen.nl",
    href: "mailto:info@louenjuristen.nl",
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@louenjuristen",
    href: "https://instagram.com/louenjuristen",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-ink py-28 md:py-36"
    >
      <div className="absolute inset-0 grain opacity-40" />
      <div className="absolute left-1/2 top-0 h-[50vmax] w-[50vmax] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[radial-gradient(circle,rgba(169,135,86,0.14)_0%,transparent_70%)]" />

      <div className="relative mx-auto max-w-content px-6 md:px-10">
        <SectionTitle
          eyebrow="Contact"
          title="Laten we kennismaken"
          align="center"
          light
        />

        <Reveal delay={0.15} className="mt-8">
          <p className="mx-auto max-w-lg text-center text-[1.02rem] leading-relaxed text-cream/60">
            Neem vrijblijvend contact op voor een kennismaking. Wij denken
            graag met u mee over de mogelijkheden.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {contactMethods.map((method, i) => {
            const Icon = method.icon;
            return (
              <Reveal key={method.label} delay={0.1 + i * 0.1}>
                <a
                  href={method.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col items-start rounded-3xl border border-cream/10 bg-cream/[0.03] p-8 transition-all duration-[400ms] ease-soft hover:border-gold/40 hover:bg-cream/[0.06]"
                >
                  <div className="flex w-full items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-cream/5 text-goldlight">
                      <Icon size={18} strokeWidth={1.4} />
                    </div>
                    <ArrowUpRight
                      size={17}
                      strokeWidth={1.4}
                      className="text-cream/30 transition-all duration-300 group-hover:text-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                  <p className="eyebrow mt-7 text-cream/40">{method.label}</p>
                  <p className="mt-2 font-display text-lg text-cream">
                    {method.value}
                  </p>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
