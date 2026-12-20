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
  title: "Disclaimer",
  description: "Disclaimer van Louén Juristenkantoor.",
};

export default function DisclaimerPage() {
  return (
    <>
      <PageHero eyebrow="Juridisch document" title="Disclaimer" />

      <section className="bg-cream pb-24 md:pb-32">
        <div className="mx-auto max-w-content px-6 md:px-10">
          <Reveal>
            <div className="mx-auto max-w-3xl">
              <LegalDownloadLink href="/documents/disclaimer-louen.pdf" />

              <LegalMeta
                lines={["Louén Juristenkantoor", "Versie 2.0", "Geldig vanaf 1 januari 2027"]}
              />

              <LegalSection heading="1. Algemeen">
                <p>
                  Deze disclaimer is van toepassing op het gebruik van de website van Louén
                  Juristenkantoor (www.louenjuristen.nl) en op alle informatie die via deze
                  website beschikbaar wordt gesteld. Louén Juristenkantoor is de eenmanszaak van
                  Louelle Jo-Ann Boot (hierna: Louén).
                </p>
                <p>
                  Wij vragen u kennis te nemen van deze disclaimer voordat u de website gebruikt.
                  Voor de dienstverlening van Louén aan opdrachtgevers gelden de algemene
                  voorwaarden van Louén en de afspraken in de opdrachtbevestiging, en niet deze
                  disclaimer.
                </p>
              </LegalSection>

              <LegalSection heading="2. Informatief karakter">
                <p>
                  De informatie op deze website is bedoeld als algemene informatie. Louén stelt de
                  inhoud met zorg samen, maar kan niet garanderen dat de informatie volledig,
                  juist, actueel of foutloos is. Wet- en regelgeving en rechtspraak kunnen
                  wijzigen. Aan de inhoud van de website kunnen geen rechten worden ontleend.
                </p>
              </LegalSection>

              <LegalSection heading="3. Geen juridisch advies en geen opdracht">
                <p>
                  De informatie op deze website is geen individueel juridisch advies en geen
                  juridisch oordeel over uw situatie. Elke juridische kwestie hangt af van de
                  feiten en omstandigheden van het geval. Handel niet alleen op grond van deze
                  website. Neem voor advies over uw situatie contact op met Louén of een andere
                  juridisch adviseur.
                </p>
                <p>
                  Een bericht dat u via de website, per e-mail, per telefoon of via social media
                  aan Louén stuurt, is geen opdracht. Er komt pas een overeenkomst tot stand zoals
                  beschreven in de algemene voorwaarden, bijvoorbeeld nadat u een
                  opdrachtbevestiging of offerte heeft aanvaard. Tot die tijd is Louén niet
                  verantwoordelijk voor het bewaken van termijnen in uw zaak. Loopt er een
                  termijn, bijvoorbeeld voor bezwaar of beroep, neem dan direct telefonisch contact
                  op en wacht niet op een reactie per e-mail. Stuur bij een eerste contact bij
                  voorkeur geen vertrouwelijke stukken mee voordat u daarom bent gevraagd.
                </p>
              </LegalSection>

              <LegalSection heading="4. Geen advocatenkantoor">
                <p>
                  Louén is een juristenkantoor en geen advocatenkantoor. Louén verricht geen
                  werkzaamheden waarvoor de wet vertegenwoordiging door een advocaat verplicht
                  stelt. Is dat in uw zaak nodig, dan wijst Louén u daarop en kan zij u, als u dat
                  wilt, helpen bij het vinden van een advocaat of andere gespecialiseerde
                  rechtsbijstandverlener.
                </p>
              </LegalSection>

              <LegalSection heading="5. Aansprakelijkheid">
                <p>Louén is niet aansprakelijk voor schade die voortvloeit uit:</p>
                <LegalUL>
                  <li>het gebruik van deze website of het vertrouwen op de informatie op deze website;</li>
                  <li>onjuistheden of onvolledigheden in de informatie op de website;</li>
                  <li>tijdelijke onbereikbaarheid van de website of technische storingen.</li>
                </LegalUL>
                <p>
                  Deze uitsluiting geldt niet bij opzet of bewuste roekeloosheid van Louén, en
                  niet voor zover de wet aansprakelijkheid niet toestaat uit te sluiten. Voor
                  aansprakelijkheid uit hoofde van een overeenkomst van opdracht gelden de
                  algemene voorwaarden van Louén.
                </p>
              </LegalSection>

              <LegalSection heading="6. Externe links">
                <p>
                  De website kan links bevatten naar websites van derden. Louén heeft geen invloed
                  op de inhoud of beschikbaarheid van die websites en is daarvoor niet
                  verantwoordelijk. Een link betekent niet dat Louén de inhoud van die website
                  onderschrijft.
                </p>
              </LegalSection>

              <LegalSection heading="7. Intellectuele eigendom">
                <p>
                  Alle teksten, afbeeldingen, logo&rsquo;s, ontwerpen, documenten, modellen,
                  downloads en andere inhoud van deze website zijn eigendom van Louén of worden
                  met toestemming van de rechthebbende gebruikt. Zij worden beschermd door het
                  auteursrecht en andere intellectuele eigendomsrechten.
                </p>
                <p>
                  Zonder voorafgaande schriftelijke toestemming van Louén mag u inhoud van de
                  website niet openbaar maken, verspreiden, wijzigen of voor commerciële
                  doeleinden gebruiken. Gebruik voor uw eigen, niet-commerciële doeleinden en
                  citeren binnen de grenzen van de wet zijn toegestaan. Louén behoudt zich
                  uitdrukkelijk het recht voor om de inhoud van de website niet te laten gebruiken
                  voor het geautomatiseerd verzamelen en analyseren van teksten en gegevens (text
                  and data mining), bijvoorbeeld voor het trainen van AI-systemen.
                </p>
              </LegalSection>

              <LegalSection heading="8. E-mail en elektronische communicatie">
                <p>
                  Louén gaat zorgvuldig om met elektronische communicatie, maar kan niet
                  garanderen dat e-mails of andere digitale berichten altijd tijdig, volledig en
                  foutloos aankomen of vertrouwelijk blijven. Louén is niet aansprakelijk voor
                  schade door storingen in elektronische communicatie, internetverbindingen of
                  technische systemen, behalve bij opzet of bewuste roekeloosheid. Gaat het om een
                  spoedeisende of termijngebonden zaak, bel dan.
                </p>
              </LegalSection>

              <LegalSection heading="9. Persoonsgegevens en cookies">
                <p>
                  Louén verwerkt persoonsgegevens die u via de website of per e-mail verstrekt,
                  volgens de Algemene verordening gegevensbescherming. Meer informatie, ook over
                  uw rechten, staat in de privacyverklaring van Louén. Gebruikt de website cookies
                  of vergelijkbare technieken, dan staat in de cookieverklaring welke dat zijn en
                  waarvoor.
                </p>
              </LegalSection>

              <LegalSection heading="10. Wijzigingen">
                <p>
                  Louén kan de inhoud van de website en deze disclaimer op elk moment wijzigen. De
                  actuele versie staat op de website. Een wijziging van de disclaimer heeft geen
                  invloed op overeenkomsten die al tot stand zijn gekomen.
                </p>
              </LegalSection>

              <LegalSection heading="11. Toepasselijk recht en bevoegde rechter">
                <p>
                  Op deze disclaimer en het gebruik van de website is uitsluitend Nederlands recht
                  van toepassing. Geschillen met een bezoeker die niet als consument handelt,
                  worden voorgelegd aan de bevoegde rechter van de rechtbank Rotterdam. Geschillen
                  met een consument worden voorgelegd aan de volgens de wet bevoegde rechter.
                </p>
              </LegalSection>

              <LegalSection heading="12. Contact">
                <p>Heeft u vragen over deze disclaimer of de website? Neem dan contact op met:</p>
                <LegalInfoCard
                  label="Louén Juristenkantoor"
                  rows={[
                    { key: "Adres", value: "Sportlaan 61, 3135 GS Vlaardingen" },
                    { key: "E-mail", value: "info@louenjuristen.nl" },
                    { key: "Telefoon", value: "+31 6 38970314" },
                    { key: "Website", value: "www.louenjuristen.nl" },
                    { key: "KvK-nummer", value: "42122671" },
                    { key: "Btw-identificatienummer", value: "NL005511949B78" },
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
