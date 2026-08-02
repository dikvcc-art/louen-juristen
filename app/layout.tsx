import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.louenjuristen.nl"),
  title: {
    default: "Louén Juristen | Juridisch advies met persoonlijke aandacht",
    template: "%s | Louén Juristen",
  },
  description:
    "Louén Juristen biedt heldere, betrouwbare juridische begeleiding met een persoonlijke aanpak. Neem vrijblijvend contact op voor een kennismaking.",
  keywords: [
    "Louén Juristen",
    "juridisch advies",
    "jurist",
    "rechtsbijstand",
    "juridische ondersteuning",
  ],
  authors: [{ name: "Louén Juristen" }],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Louén Juristen | Juridisch advies met persoonlijke aandacht",
    description:
      "Heldere, betrouwbare juridische begeleiding met een persoonlijke aanpak. Neem vrijblijvend contact op voor een kennismaking.",
    url: "https://www.louenjuristen.nl",
    siteName: "Louén Juristen",
    locale: "nl_NL",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Louén Juristen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Louén Juristen",
    description: "Juridisch advies met persoonlijke aandacht.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-cream text-ink font-body antialiased">
        {children}
      </body>
    </html>
  );
}
