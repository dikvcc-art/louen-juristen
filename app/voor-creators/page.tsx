import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import ServiceFullList from "@/components/ServiceFullList";
import SlideImageText from "@/components/SlideImageText";
import PricingCard from "@/components/PricingCard";
import Reveal from "@/components/Reveal";
import {
  servicesCreators,
  pricingPackagesCreators,
  pricingCreatorsClosing,
  contactHref,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Juridische hulp voor creators en influencers",
  description:
    "Samenwerking met een merk? LOUÉN controleert je contract, legt afspraken vast en helpt bij onbetaalde facturen.",
};

export default function VoorCreatorsPage() {
  const external = contactHref.startsWith("http");

  return (
    <>
      <PageHero
        eyebrow="LOUÉN for creators"
        title="Juridische ondersteuning voor creators"
        intro="Werk je samen met merken, bureaus of andere creators? Dan maak je afspraken over geld, planning en het gebruik van jouw content. Ik help je om die afspraken goed vast te leggen en kijk mee als het anders loopt dan afgesproken."
      />

      <section className="bg-cream pb-14 pt-2 md:py-20">
        <SlideImageText
          src="/images/creators-detail.jpg"
          alt="Detail van de LOUÉN-iPad met het kantoorlogo"
          imageSide="right"
        >
          <span className="eyebrow text-gold">LOUÉN for creators</span>
          <p className="mt-5 font-display text-2xl leading-snug text-ink sm:text-3xl">
            Jij maakt de content. Ik kijk naar de afspraken.
          </p>
        </SlideImageText>
      </section>

      <section className="bg-cream pb-20 pt-8 md:py-28">
        <div className="mx-auto max-w-content px-6 md:px-10">
          <ServiceFullList items={servicesCreators} />
        </div>
      </section>

      <section className="bg-beige/40 py-20 md:py-28">
        <div className="mx-auto max-w-content px-6 md:px-10">
          <Reveal>
            <div className="mx-auto max-w-2xl rounded-3xl border border-line bg-cream p-8 text-center md:p-10">
              <span className="eyebrow text-gold">Goed om te weten</span>
              <p className="mt-5 text-[0.95rem] leading-relaxed text-graphite">
                Ook gratis producten, uitnodigingen en commissie via een link kunnen betekenen dat
                je de samenwerking moet vermelden. Sinds 1 juli 2026 geldt daarvoor een vernieuwde
                reclamecode. Maak je regelmatig video&rsquo;s en verdien je daarmee? Dan kan ook de
                Mediawet voor je gelden.
              </p>
            </div>
          </Reveal>

          <div className="mt-16">
            <Reveal>
              <h2 className="text-center font-display text-3xl text-ink">
                Pakketten voor creators
              </h2>
            </Reveal>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {pricingPackagesCreators.map((pkg, i) => (
                <PricingCard key={pkg.name} {...pkg} price={pkg.priceExcl} delay={i * 0.08} />
              ))}
            </div>
            <Reveal delay={0.2}>
              <p className="mx-auto mt-10 max-w-xl text-center text-[0.9rem] leading-relaxed text-graphite">
                {pricingCreatorsClosing}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="mx-auto mt-16 max-w-xl text-center">
              <p className="text-[0.98rem] leading-relaxed text-graphite">
                Heb je een contract klaarliggen? Stuur het voordat je tekent. Een Check kost €125,
                exclusief btw.
              </p>
              <a
                href={contactHref}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="group mt-8 inline-flex items-center gap-3 rounded-full bg-ink px-8 py-3.5 text-sm tracking-wide text-cream transition-all duration-300 ease-soft hover:bg-gold"
              >
                Neem contact op
                <ArrowRight
                  size={15}
                  strokeWidth={1.6}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
