"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-cream"
    >
      {/* Achtergrond: rustige gelaagde gradient als placeholder voor sfeerbeeld */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_-10%,#EDE6DA_0%,#FAF7F2_55%)]" />
        <div className="absolute inset-0 grain opacity-60" />
        <div className="absolute left-1/2 top-1/2 h-[70vmax] w-[70vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(169,135,86,0.08)_0%,transparent_70%)]" />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-cream to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-content flex-col items-center px-6 text-center">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="eyebrow mb-8 text-gold"
        >
          Juridisch Advies &middot; Rotterdam
        </motion.span>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 font-display text-2xl tracking-wide text-ink/70 sm:text-3xl"
        >
          Lou&eacute;n Juristen
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl font-display text-[2.6rem] font-medium leading-[1.12] text-ink sm:text-6xl md:text-[4.2rem]"
        >
          Helderheid en vertrouwen
          <br className="hidden sm:block" /> in elk juridisch vraagstuk
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 max-w-xl text-balance text-[1.05rem] leading-relaxed text-graphite"
        >
          Lou&eacute;n Juristen begeleidt particulieren en ondernemers met
          persoonlijk, deskundig advies &mdash; rustig, zorgvuldig en altijd
          met uw belang voorop.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12"
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 rounded-full bg-ink px-9 py-4 text-sm tracking-wide text-cream transition-all duration-300 ease-soft hover:bg-gold"
          >
            Neem contact op
            <ArrowRight
              size={16}
              strokeWidth={1.5}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#over-ons"
        aria-label="Scroll naar beneden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.1 }}
        className="absolute bottom-9 left-1/2 z-10 -translate-x-1/2 text-graphite/60 hover:text-gold transition-colors duration-300"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={20} strokeWidth={1.3} />
        </motion.div>
      </motion.a>
    </section>
  );
}
