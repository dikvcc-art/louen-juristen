import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import {
  LegalSection,
  LegalUL,
  LegalMeta,
  LegalInfoCard,
  LegalDownloadLink,
} from "@/components/LegalContent";

export const metadata: Metadata = {
  title: "Cookieverklaring",
  description: "Cookieverklaring van Louén Juristenkantoor.",
};

export default function CookieverklaringPage() {
  return (
    <>
      <PageHero eyebrow="Juridisch document" title="Cookieverklaring" />

      <section className="bg-cream pb-24 md:pb-32">
        <div className="mx-auto max-w-content px-6 md:px-10">
          <Reveal>
            <div className="mx-auto max-w-3xl">
              <LegalDownloadLink href="/documents/cookieverklaring-louen.pdf" />

              <LegalMeta
                lines={["Louén Juristenkantoor", "Versie 1.0", "Geldig vanaf 1 januari 2027"]}
              />

              <LegalSection heading="Artikel 1 – Wie zijn wij">
                <p>
                  Deze cookieverklaring geldt voor de website www.louenjuristen.nl van Louén
                  Juristenkantoor, de eenmanszaak van Louelle Jo-Ann Boot, gevestigd aan de
                  Sportlaan 61, 3135 GS Vlaardingen, ingeschreven bij de Kamer van Koophandel onder
                  nummer 42122671.
                </p>
                <p className="mt-4">
                  Louén vindt het belangrijk dat u weet wat er gebeurt wanneer u haar website
                  bezoekt. In deze verklaring leest u of en welke cookies Louén gebruikt, waarom
                  zij dat doet en wat u daarin zelf kunt regelen.
                </p>
              </LegalSection>

              <LegalSection heading="Artikel 2 – Wat zijn cookies">
                <p>
                  Cookies zijn kleine tekstbestanden die bij een bezoek aan een website op uw
                  computer, tablet of telefoon worden opgeslagen. Vergelijkbare technieken, zoals
                  pixels en lokale opslag in de browser, vallen in deze verklaring ook onder het
                  begrip cookies.
                </p>
                <p className="mt-4">Er zijn verschillende soorten cookies:</p>
                <LegalUL>
                  <li>
                    <strong>Functionele cookies:</strong> nodig om de website goed en veilig te
                    laten werken.
                  </li>
                  <li>
                    <strong>Analytische cookies:</strong> geven inzicht in hoe bezoekers de website
                    gebruiken.
                  </li>
                  <li>
                    <strong>Tracking- en marketingcookies:</strong> volgen uw surfgedrag, vaak over
                    meerdere websites, om bijvoorbeeld gerichte advertenties te tonen.
                  </li>
                </LegalUL>
              </LegalSection>

              <LegalSection heading="Artikel 3 – Welke cookies gebruikt Louén">
                <p>
                  Louén gebruikt op haar website uitsluitend functionele cookies. Deze zijn
                  noodzakelijk om de website technisch goed te laten werken en te beveiligen. Voor
                  het plaatsen van functionele cookies is geen toestemming vereist (artikel 11.7a
                  Telecommunicatiewet).
                </p>
                <p className="mt-4">
                  Louén gebruikt geen analytische cookies en geen tracking- of marketingcookies, en
                  deelt geen bezoekgegevens met adverteerders. Daarom ziet u bij uw bezoek ook geen
                  cookiemelding waarin om toestemming wordt gevraagd.
                </p>
              </LegalSection>

              <LegalSection heading="Artikel 4 – Links naar sociale media en WhatsApp">
                <p>
                  Op de website staan links naar de accounts van Louén op Instagram en LinkedIn en
                  een link om via WhatsApp contact op te nemen. Dit zijn gewone links: er worden
                  geen knoppen of inhoud van deze partijen in de website geladen. Pas wanneer u op
                  zo&apos;n link klikt, verlaat u de website van Louén.
                </p>
                <p className="mt-4">
                  Instagram, LinkedIn en WhatsApp kunnen vervolgens hun eigen cookies plaatsen.
                  Daarop heeft Louén geen invloed. Louén raadt u aan de privacy- en
                  cookieverklaringen van deze partijen te lezen.
                </p>
              </LegalSection>

              <LegalSection heading="Artikel 5 – Cookies beheren en verwijderen">
                <p>
                  U kunt cookies altijd zelf beheren via de instellingen van uw browser. U kunt
                  daar cookies weigeren, laten melden wanneer een cookie wordt geplaatst, of eerder
                  geplaatste cookies verwijderen. Hoe dit werkt, verschilt per browser; raadpleeg
                  hiervoor de helpfunctie van uw browser.
                </p>
                <p className="mt-4">
                  Let op: als u functionele cookies uitschakelt, werkt de website mogelijk niet
                  meer volledig.
                </p>
              </LegalSection>

              <LegalSection heading="Artikel 6 – Persoonsgegevens">
                <p>
                  Voor zover via cookies persoonsgegevens worden verwerkt, gebeurt dat zoals
                  beschreven in de privacyverklaring van Louén op haar website. Daarin leest u ook
                  welke rechten u heeft, zoals het recht op inzage, correctie en verwijdering, en
                  dat u een klacht kunt indienen bij de Autoriteit Persoonsgegevens.
                </p>
              </LegalSection>

              <LegalSection heading="Artikel 7 – Wijzigingen">
                <p>
                  Louén kan deze cookieverklaring wijzigen, bijvoorbeeld wanneer de website
                  verandert of wanneer zij in de toekomst andere cookies gaat gebruiken. Gaat Louén
                  cookies gebruiken waarvoor toestemming nodig is, dan vraagt zij u daar vooraf om.
                  De meest actuele versie staat altijd op de website.
                </p>
              </LegalSection>

              <LegalSection heading="Artikel 8 – Contact">
                <p>Heeft u vragen over deze cookieverklaring? Neem dan contact op met Louén:</p>
                <LegalInfoCard
                  label="Louén Juristenkantoor"
                  rows={[
                    { key: "Adres", value: "Sportlaan 61, 3135 GS Vlaardingen" },
                    { key: "E-mail", value: "info@louenjuristen.nl" },
                    { key: "Telefoon", value: "+31 6 38970314" },
                    { key: "Website", value: "www.louenjuristen.nl" },
                  ]}
                />
              </LegalSection>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
