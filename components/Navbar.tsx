"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Over ons", href: "#over-ons" },
  { label: "Diensten", href: "#diensten" },
  { label: "Waarom Louén", href: "#waarom-louen" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-soft ${
          scrolled
            ? "bg-cream/80 backdrop-blur-md shadow-[0_1px_0_0_rgba(28,27,25,0.06)]"
            : "bg-transparent"
        }`}
      >
        <nav className="mx-auto max-w-content px-6 md:px-10 flex items-center justify-between h-20 md:h-24">
          <a
            href="#top"
            className="font-display text-xl md:text-2xl tracking-wide text-ink"
          >
            Lou&eacute;n <span className="text-gold">Juristen</span>
          </a>

          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[0.9rem] text-graphite hover:text-ink transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <a
              href="#contact"
              className="ml-2 inline-flex items-center rounded-full border border-ink/15 bg-ink px-6 py-2.5 text-[0.85rem] text-cream transition-all duration-300 hover:bg-gold hover:border-gold"
            >
              Neem contact op
            </a>
          </div>

          <button
            aria-label="Menu openen"
            onClick={() => setMenuOpen(true)}
            className="md:hidden text-ink p-2 -mr-2"
          >
            <Menu size={26} strokeWidth={1.5} />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[60] bg-ink"
          >
            <div className="flex items-center justify-between h-20 px-6">
              <span className="font-display text-xl text-cream">
                Lou&eacute;n <span className="text-gold">Juristen</span>
              </span>
              <button
                aria-label="Menu sluiten"
                onClick={() => setMenuOpen(false)}
                className="text-cream p-2 -mr-2"
              >
                <X size={26} strokeWidth={1.5} />
              </button>
            </div>

            <nav className="flex flex-col px-6 mt-10 gap-2">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.1 + i * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="font-display text-3xl text-cream/90 py-3 border-b border-cream/10"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8 inline-flex w-fit items-center rounded-full bg-gold px-7 py-3 text-ink text-sm"
              >
                Neem contact op
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
