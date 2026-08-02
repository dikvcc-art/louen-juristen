import { Instagram, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink border-t border-cream/10">
      <div className="mx-auto flex max-w-content flex-col items-center gap-8 px-6 py-14 md:flex-row md:justify-between md:px-10">
        <span className="font-display text-lg text-cream/90">
          Lou&eacute;n <span className="text-gold">Juristen</span>
        </span>

        <div className="flex items-center gap-5">
          <a
            href="#"
            aria-label="Instagram"
            className="text-cream/40 transition-colors duration-300 hover:text-gold"
          >
            <Instagram size={18} strokeWidth={1.4} />
          </a>
          <a
            href="#"
            aria-label="LinkedIn"
            className="text-cream/40 transition-colors duration-300 hover:text-gold"
          >
            <Linkedin size={18} strokeWidth={1.4} />
          </a>
          <a
            href="mailto:info@louenjuristen.nl"
            aria-label="E-mail"
            className="text-cream/40 transition-colors duration-300 hover:text-gold"
          >
            <Mail size={18} strokeWidth={1.4} />
          </a>
        </div>

        <p className="text-xs text-cream/30">
          &copy; {year} Lou&eacute;n Juristen. Alle rechten voorbehouden.
        </p>
      </div>
    </footer>
  );
}
