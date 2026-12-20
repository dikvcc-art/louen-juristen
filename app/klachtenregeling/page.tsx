import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import {
  LegalSection,
  LegalOL,
  LegalSubOL,
  LegalMeta,
  LegalInfoCard,
  LegalDownloadLink,
} from "@/components/LegalContent";

export const metadata: Metadata = {
  title: "Klachtenregeling",
  description: "Klachtenregeling van Louén Juristenkantoor.",
};

export default function KlachtenregelingPage() {
  return (
    <>
      <PageHero eyebrow="Juridisch document" title="Klachtenregeling" />

      <section className="bg-cream pb-24 md:pb-32">
        <div className="mx-auto max-w-content px-6 md:px-10">
          <Reveal>
            <div className="mx-auto max-w-3xl">
              <LegalDownloadLink href="/documents/klachtenregeling-louen.pdf" />

              <LegalMeta
                lines={["Louén Juristenkantoor", "Versie 2.0", "Geldig vanaf 1 januari 2027"]}
              />

              <LegalSection heading="Artikel 1 – Doel en reikwijdte">
                <LegalOL>
                  <li>
                    Louén Juristenkantoor (hierna: Louén) streeft naar zorgvuldige
                    dienstverlening. Toch kan een opdrachtgever ontevreden zijn. Deze
                    klachtenregeling beschrijft hoe Louén een klacht behandelt, zodat een klacht
                    serieus, snel en op een voorspelbare manier wordt afgehandeld.
                  </li>
                  <li>
                    Deze regeling maakt deel uit van de algemene voorwaarden van Louén (artikel
                    20) en geldt voor klachten van opdrachtgevers en voormalige opdrachtgevers.
                  </li>
                </LegalOL>
              </LegalSection>

              <LegalSection heading="Artikel 2 – Begripsbepaling">
                <LegalOL>
                  <li>
                    Klacht: elke uiting van ontevredenheid van een opdrachtgever of voormalige
                    opdrachtgever (de klager) over de totstandkoming, uitvoering of kwaliteit van
                    de dienstverlening van Louén, over de facturering, of over het gedrag van
                    Louelle Jo-Ann Boot of van een derde die Louén voor de opdracht heeft
                    ingeschakeld.
                  </li>
                  <li>
                    Klachtbehandelaar: Louelle Jo-Ann Boot. Is de klacht tegen haarzelf gericht,
                    dan behandelt zij de klacht met extra zorg en kan zij, als de klager daarom
                    vraagt, een onafhankelijke derde, zoals een mediator, voorstellen voor het
                    gesprek over de klacht.
                  </li>
                </LegalOL>
              </LegalSection>

              <LegalSection heading="Artikel 3 – Een klacht indienen">
                <LegalOL>
                  <li>
                    Een klacht kan per e-mail worden ingediend via info@louenjuristen.nl, of per
                    post aan Louén Juristenkantoor, Sportlaan 61, 3135 GS Vlaardingen. Een klacht
                    die telefonisch of persoonlijk wordt gemeld, legt Louén schriftelijk vast en
                    stuurt zij ter bevestiging aan de klager.
                  </li>
                  <li>
                    De klager meldt de klacht zo snel mogelijk, bij voorkeur binnen dertig (30)
                    dagen nadat hij de aanleiding kende of redelijkerwijs had kunnen kennen. Dit is
                    geen vervaltermijn. Een latere klacht behandelt Louén ook, maar de klager moet
                    wel binnen bekwame tijd klagen nadat hij de tekortkoming heeft ontdekt.
                  </li>
                  <li>
                    Een klacht bevat bij voorkeur:
                    <LegalSubOL>
                      <li>naam en contactgegevens van de klager;</li>
                      <li>een omschrijving van de klacht en van wat de klager wil bereiken;</li>
                      <li>de datum of periode waarop de gebeurtenis plaatsvond;</li>
                      <li>relevante stukken.</li>
                    </LegalSubOL>
                  </li>
                </LegalOL>
              </LegalSection>

              <LegalSection heading="Artikel 4 – Ontvangstbevestiging">
                <LegalOL>
                  <li>Louén bevestigt de klacht schriftelijk binnen vijf (5) werkdagen na ontvangst.</li>
                  <li>
                    Is meer informatie nodig, dan vraagt Louén de klager die aan te vullen binnen
                    een redelijke termijn. De behandeltermijn loopt dan pas door zodra Louén de
                    informatie heeft ontvangen.
                  </li>
                </LegalOL>
              </LegalSection>

              <LegalSection heading="Artikel 5 – Behandeling van de klacht">
                <LegalOL>
                  <li>Louén behandelt elke klacht zorgvuldig, onpartijdig en vertrouwelijk.</li>
                  <li>
                    Louén onderzoekt de klacht en geeft de klager de gelegenheid die toe te
                    lichten, op verzoek ook in een persoonlijk of digitaal gesprek.
                  </li>
                  <li>
                    Louén streeft ernaar de klacht samen met de klager op te lossen. Als zij dat
                    nuttig vindt, en de klager instemt, kunnen partijen een mediator inschakelen.
                  </li>
                  <li>
                    Bevat de klacht een aansprakelijkstelling, dan kan Louén verplicht zijn deze te
                    melden bij haar beroepsaansprakelijkheidsverzekeraar. Louén doet dat, en
                    verstrekt aan de verzekeraar de gegevens die daarvoor nodig zijn. Louén erkent
                    in dat geval geen aansprakelijkheid zonder overleg met de verzekeraar. De
                    klacht wordt daarnaast gewoon volgens deze regeling behandeld.
                  </li>
                  <li>
                    Gaat de klacht over de verwerking van persoonsgegevens, dan kan de klager zich
                    daarnaast wenden tot de Autoriteit Persoonsgegevens.
                  </li>
                </LegalOL>
              </LegalSection>

              <LegalSection heading="Artikel 6 – Beslissing">
                <LegalOL>
                  <li>Louén reageert inhoudelijk en schriftelijk binnen vier (4) weken na ontvangst van de klacht.</li>
                  <li>
                    Is meer tijd nodig, dan meldt Louén dat binnen die vier weken aan de klager,
                    met de reden en de termijn waarbinnen een reactie volgt.
                  </li>
                  <li>
                    De reactie bevat een gemotiveerd oordeel over de klacht en, als de klacht
                    gegrond is, de maatregelen of oplossing die Louén voorstelt.
                  </li>
                  <li>
                    Is de klager het niet eens met de reactie, dan kan hij dat binnen vier (4)
                    weken schriftelijk laten weten. Louén beoordeelt de klacht dan nog één keer en
                    reageert binnen vier (4) weken.
                  </li>
                </LegalOL>
              </LegalSection>

              <LegalSection heading="Artikel 7 – Vertrouwelijkheid">
                <p>
                  Louén en iedereen die zij bij de klachtbehandeling betrekt, behandelt de klacht
                  en de verstrekte informatie vertrouwelijk, tenzij de wet, een rechterlijke
                  uitspraak of de melding aan de verzekeraar (artikel 5 lid 4) anders vereist.
                </p>
              </LegalSection>

              <LegalSection heading="Artikel 8 – Kosten">
                <p>Voor het indienen en behandelen van een klacht betaalt de klager niets.</p>
              </LegalSection>

              <LegalSection heading="Artikel 9 – Betaling tijdens de klachtbehandeling">
                <LegalOL>
                  <li>
                    Het indienen van een klacht schort de betalingsverplichting niet vanzelf op.
                    De wettelijke bevoegdheden van de klager, zoals een consument, blijven
                    onverlet.
                  </li>
                  <li>
                    Louén zet voor het deel van een factuur dat de klager met de klacht betwist,
                    geen incassostappen totdat zij op de klacht heeft beslist, tenzij uitstel haar
                    belangen onevenredig schaadt of de wet iets anders vereist. Het onbetwiste deel
                    blijft op tijd verschuldigd.
                  </li>
                </LegalOL>
              </LegalSection>

              <LegalSection heading="Artikel 10 – Bewaartermijn">
                <p>
                  Louén bewaart klachten en de bijbehorende stukken vijf (5) jaar na afhandeling,
                  in lijn met de bewaartermijn voor het dossier in haar algemene voorwaarden, en
                  langer als de wet dat voorschrijft.
                </p>
              </LegalSection>

              <LegalSection heading="Artikel 11 – Geschillen en slotbepalingen">
                <LegalOL>
                  <li>
                    Komen partijen er niet uit, dan kan de klager het geschil voorleggen aan de
                    bevoegde rechter. Voor een zakelijke opdrachtgever is dat de rechtbank
                    Rotterdam, voor een consument de volgens de wet bevoegde rechter.
                  </li>
                  <li>Op deze klachtenregeling is uitsluitend Nederlands recht van toepassing.</li>
                  <li>
                    Louén kan deze klachtenregeling wijzigen. De versie die geldt op het moment dat
                    de klacht wordt ingediend, is van toepassing. De actuele versie staat op de
                    website en wordt op verzoek kosteloos toegezonden.
                  </li>
                </LegalOL>
              </LegalSection>

              <LegalSection heading="Contact">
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
