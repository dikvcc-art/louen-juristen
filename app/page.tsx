import Hero from "@/components/Hero";
import WhyChoose from "@/components/WhyChoose";
import ServiceTeaser from "@/components/ServiceTeaser";
import SectionTitle from "@/components/SectionTitle";
import AboutPreview from "@/components/AboutPreview";
import Reveal from "@/components/Reveal";
import InstagramShowcase from "@/components/InstagramShowcase";
import Timeline from "@/components/Timeline";
import CTASection from "@/components/CTASection";
import {
  servicesParticulieren,
  servicesOndernemers,
  servicesCreators,
  aboutText,
} from "@/lib/content";

export default function Home() {
  return (
    <>
      <Hero />
      <WhyChoose />

      <section id="diensten" className="bg-cream py-24 md:py-32">
        <div className="mx-auto max-w-content px-6 md:px-10">
          <SectionTitle eyebrow="Diensten" title="Mijn diensten" align="center" />

          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
            <ServiceTeaser
              title="Voor particulieren"
              items={servicesParticulieren}
              href="/voor-particulieren"
            />
            <ServiceTeaser
              title="Voor ondernemers"
              items={servicesOndernemers}
              href="/voor-ondernemers"
              delay={0.08}
            />
            <ServiceTeaser
              title="Voor creators"
              items={servicesCreators}
              href="/voor-creators"
              delay={0.16}
            />
          </div>
        </div>
      </section>

      <AboutPreview />

      <section className="bg-beige/40 py-24 md:py-32">
        <div className="mx-auto max-w-2xl px-6 text-center md:px-10">
          <Reveal>
            <span className="eyebrow text-gold">Mijn aanpak</span>
            <p className="mt-6 font-display text-2xl leading-snug text-ink sm:text-3xl">
              {aboutText.aanpak}
            </p>
          </Reveal>
        </div>
      </section>

      <InstagramShowcase />

      <Timeline />
      <CTASection />
    </>
  );
}
