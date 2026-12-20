import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { LegalDownloadLink, LegalMeta, LegalInfoCard } from "@/components/LegalContent";

export const metadata: Metadata = {
  title: "Algemene Voorwaarden",
  description: "Algemene voorwaarden van Louén Juristenkantoor.",
};

function Article({
  number,
  title,
  children,
}: {
  number: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-line pb-10 pt-10 first:pt-0">
      <h2 className="font-display text-xl text-ink sm:text-2xl">
        Artikel {number} &ndash; {title}
      </h2>
      <div className="mt-5 space-y-4 text-[0.95rem] leading-relaxed text-graphite">
        {children}
      </div>
    </div>
  );
}

function OL({ children }: { children: React.ReactNode }) {
  return <ol className="list-decimal space-y-3 pl-5 marker:text-graphite/50">{children}</ol>;
}

function SubOL({ children }: { children: React.ReactNode }) {
  return (
    <ol className="mt-2 list-[lower-alpha] space-y-1.5 pl-5 marker:text-graphite/50">
      {children}
    </ol>
  );
}

export default function AlgemeneVoorwaardenPage() {
  return (
    <>
      <PageHero eyebrow="Juridisch document" title="Algemene Voorwaarden" />

      <section className="bg-cream pb-24 md:pb-32">
        <div className="mx-auto max-w-content px-6 md:px-10">
          <Reveal>
            <div className="mx-auto max-w-3xl">
              <LegalDownloadLink href="/documents/algemene-voorwaarden-louen.pdf" />

              <LegalMeta
                lines={["Louén Juristenkantoor", "Versie 2.0", "Geldig vanaf 1 januari 2027"]}
              />

              <Article number={1} title="Definities">
                <OL>
                  <li>
                    In deze algemene voorwaarden wordt verstaan onder:
                    <div className="mt-3 space-y-2">
                      <p>
                        <strong>Louén:</strong> Louén Juristenkantoor, de eenmanszaak van Louelle
                        Jo-Ann Boot, gevestigd aan de Sportlaan 61, 3135 GS Vlaardingen,
                        ingeschreven bij de Kamer van Koophandel onder nummer 42122671, handelend
                        onder de naam Louén Juristenkantoor.
                      </p>
                      <p>
                        <strong>Opdrachtgever:</strong> de natuurlijke persoon of rechtspersoon die
                        met Louén een overeenkomst aangaat of aan wie Louén een offerte uitbrengt.
                      </p>
                      <p>
                        <strong>Consument:</strong> een opdrachtgever die een natuurlijk persoon is
                        en niet handelt in de uitoefening van een beroep of bedrijf.
                      </p>
                      <p>
                        <strong>Zakelijke opdrachtgever:</strong> een opdrachtgever die geen
                        consument is.
                      </p>
                      <p>
                        <strong>Overeenkomst:</strong> de overeenkomst van opdracht als bedoeld in
                        artikel 7:400 van het Burgerlijk Wetboek (BW) tussen Louén en
                        opdrachtgever, met inbegrip van elke wijziging, aanvulling en
                        vervolgopdracht.
                      </p>
                      <p>
                        <strong>Werkzaamheden:</strong> alle juridische, adviserende en
                        ondersteunende diensten die Louén voor opdrachtgever verricht, zoals
                        juridisch advies, dossierbeoordeling, het opstellen of beoordelen van
                        documenten, correspondentie, bezwaar- en klaagschriften,
                        ingebrekestellingen, onderhandelingen en incassowerkzaamheden.
                      </p>
                      <p>
                        <strong>Schriftelijk:</strong> per brief of langs elektronische weg,
                        waaronder e-mail, mits de inhoud duurzaam kan worden opgeslagen.
                      </p>
                      <p>
                        <strong>Overeenkomst op afstand:</strong> een overeenkomst die wordt
                        gesloten zonder gelijktijdige fysieke aanwezigheid van partijen, met
                        uitsluitend gebruik van communicatie op afstand zoals e-mail, telefoon of
                        videobellen.
                      </p>
                    </div>
                  </li>
                  <li>
                    Waar in deze voorwaarden &ldquo;opdrachtgever&rdquo; staat, gelden de
                    bepalingen voor consumenten en zakelijke opdrachtgevers, tenzij de bepaling
                    uitdrukkelijk anders aangeeft.
                  </li>
                </OL>
              </Article>

              <Article number={2} title="Identiteit en contactgegevens">
                <p>
                  Louén Juristenkantoor is een eenmanszaak, gedreven door Louelle Jo-Ann Boot.
                  Louén is een juridisch dienstverlener en geen advocatenkantoor.
                </p>
                <LegalInfoCard
                  label="Louén Juristenkantoor"
                  rows={[
                    { key: "Vestigingsadres", value: "Sportlaan 61, 3135 GS Vlaardingen" },
                    { key: "E-mailadres", value: "info@louenjuristen.nl" },
                    { key: "Telefoonnummer", value: "+31 6 38970314" },
                    { key: "Website", value: "www.louenjuristen.nl" },
                    { key: "KvK-nummer", value: "42122671" },
                    { key: "Btw-identificatienummer", value: "NL005511949B78" },
                  ]}
                />
              </Article>

              <Article number={3} title="Toepasselijkheid">
                <OL>
                  <li>
                    Deze voorwaarden zijn van toepassing op alle offertes, overeenkomsten en
                    werkzaamheden van Louén en op alle daaruit voortvloeiende rechtsverhoudingen.
                  </li>
                  <li>
                    Louén stelt deze voorwaarden aan opdrachtgever ter beschikking vóór of bij het
                    sluiten van de overeenkomst, bij voorkeur als bijlage bij de offerte of
                    opdrachtbevestiging. Is dat redelijkerwijs niet mogelijk, dan geeft Louén aan
                    waar de voorwaarden zijn in te zien en dat zij op verzoek kosteloos worden
                    toegezonden.
                  </li>
                  <li>
                    Door akkoord te gaan met een offerte of opdrachtbevestiging, of door een
                    opdracht te verstrekken, verklaart opdrachtgever deze voorwaarden te hebben
                    ontvangen en ermee in te stemmen.
                  </li>
                  <li>Afwijkingen van deze voorwaarden gelden alleen als Louén ze schriftelijk heeft bevestigd.</li>
                  <li>De toepasselijkheid van algemene voorwaarden van opdrachtgever wordt uitdrukkelijk uitgesloten.</li>
                  <li>
                    Is een bepaling nietig of wordt zij vernietigd, dan blijven de overige
                    bepalingen van kracht. Partijen vervangen die bepaling dan door een geldige
                    bepaling die zoveel mogelijk dezelfde strekking heeft.
                  </li>
                  <li>
                    Bepalingen van dwingend consumentenrecht gaan voor, voor zover een bepaling in
                    deze voorwaarden ten nadele van een consument daarvan afwijkt.
                  </li>
                  <li>
                    Dat Louén een bepaling van deze voorwaarden niet of niet steeds toepast,
                    betekent niet dat zij afstand doet van haar recht om dat later wel te doen.
                  </li>
                </OL>
              </Article>

              <Article number={4} title="Offertes en totstandkoming van de overeenkomst">
                <OL>
                  <li>
                    Offertes en prijsopgaven van Louén zijn geldig gedurende dertig (30) dagen na
                    dagtekening, tenzij een andere termijn is vermeld. Louén kan een vrijblijvende
                    offerte tot aan de aanvaarding intrekken.
                  </li>
                  <li>
                    Een overeenkomst komt tot stand op het moment dat opdrachtgever een offerte of
                    opdrachtbevestiging van Louén schriftelijk aanvaardt, waaronder per e-mail, of,
                    als dat eerder gebeurt, op het moment dat Louén op verzoek van opdrachtgever
                    met de werkzaamheden begint.
                  </li>
                  <li>Kennelijke verschrijvingen en rekenfouten in een offerte binden Louén niet.</li>
                  <li>Een aanbieding of prijsafspraak geldt alleen voor de opdracht waarvoor zij is gedaan.</li>
                  <li>
                    Verstrekken meerdere personen gezamenlijk een opdracht, dan zijn zij elk
                    hoofdelijk aansprakelijk voor de nakoming van de verplichtingen uit de
                    overeenkomst (artikel 7:407 BW).
                  </li>
                </OL>
              </Article>

              <Article number={5} title="Uitvoering van de opdracht">
                <OL>
                  <li>
                    Louén voert de overeenkomst uit met de zorg van een goed opdrachtnemer
                    (artikel 7:401 BW) en naar beste inzicht en vermogen.
                  </li>
                  <li>
                    Louén heeft een inspanningsverplichting en geen resultaatsverplichting. Zij kan
                    de uitkomst van een procedure, bezwaar, klacht, onderhandeling of andere actie
                    niet garanderen.
                  </li>
                  <li>
                    Louén is geen advocaat en verricht geen werkzaamheden waarvoor de wet
                    vertegenwoordiging door een advocaat verplicht stelt. Waar de wet dat toestaat,
                    kan Louén als gemachtigde van opdrachtgever optreden. Vraagt een zaak om een
                    advocaat, dan adviseert Louén opdrachtgever dat tijdig en kan zij opdrachtgever
                    helpen bij het vinden van een advocaat.
                  </li>
                  <li>
                    Louén mag derden bij de uitvoering inschakelen als dat voor een zorgvuldige
                    uitvoering nodig of wenselijk is. Zij overlegt dit vooraf met opdrachtgever als
                    dat voor opdrachtgever tot extra kosten leidt. Louén zet daarbij de zorg voort
                    die van haar mag worden verwacht.
                  </li>
                  <li>
                    Termijnen die Louén noemt zijn indicatief, tenzij schriftelijk is
                    overeengekomen dat sprake is van een fatale termijn.
                  </li>
                  <li>
                    Bij incassowerkzaamheden ontvangt Louén zelf geen gelden voor opdrachtgever,
                    tenzij schriftelijk anders is overeengekomen. Kosten van deurwaarders en andere
                    derden komen voor rekening van opdrachtgever, voor zover die niet op de
                    wederpartij kunnen worden verhaald.
                  </li>
                  <li>
                    Een proceskostenveroordeling dekt meestal maar een deel van de werkelijke
                    kosten. Het deel dat niet door de wederpartij wordt vergoed, blijft voor
                    rekening van opdrachtgever.
                  </li>
                  <li>
                    Louén adviseert uitsluitend over Nederlands recht. Is buitenlands of ander
                    niet-Nederlands recht van belang, dan wijst zij opdrachtgever daarop en
                    adviseert zij daarover niet.
                  </li>
                </OL>
              </Article>

              <Article number={6} title="Verplichtingen van de opdrachtgever">
                <OL>
                  <li>
                    Opdrachtgever verstrekt alle gegevens en stukken die Louén nodig heeft
                    volledig, juist en op tijd, en blijft ook daarna alle relevante ontwikkelingen
                    direct doorgeven.
                  </li>
                  <li>
                    Opdrachtgever staat in voor de juistheid en volledigheid van de informatie die
                    hij verstrekt, ook als die van derden afkomstig is. Louén mag van die
                    informatie uitgaan, tenzij zij redelijkerwijs aan de juistheid had moeten
                    twijfelen.
                  </li>
                  <li>
                    Opdrachtgever geeft Louén stukken waarin een termijn loopt (zoals een
                    dagvaarding, beschikking of besluit) zo snel mogelijk door. Louén bewaakt
                    termijnen die voortvloeien uit de overeengekomen werkzaamheden. Zij is niet
                    verantwoordelijk voor termijnen die zijn verstreken voordat opdrachtgever de
                    stukken aan haar heeft gegeven, of die buiten de opdracht vallen.
                  </li>
                  <li>
                    Verstrekt opdrachtgever informatie niet, niet volledig of niet op tijd, dan mag
                    Louén de werkzaamheden opschorten. Extra kosten daardoor, zoals extra uren, mag
                    zij in rekening brengen. Bij een consument doet zij dat alleen nadat zij hem
                    hierover heeft geïnformeerd.
                  </li>
                  <li>
                    Opdrachtgever werkt redelijk mee en geeft Louén de ruimte om de opdracht naar
                    eigen professioneel inzicht uit te voeren, onder voorbehoud van het recht om
                    aanwijzingen te geven (artikel 7:402 BW).
                  </li>
                </OL>
              </Article>

              <Article number={7} title="Communicatie">
                <OL>
                  <li>
                    Louén communiceert met opdrachtgever per e-mail, telefoon, videobellen,
                    WhatsApp of een ander digitaal middel. Opdrachtgever stemt ermee in dat zij
                    rechtsgeldig langs elektronische weg communiceren.
                  </li>
                  <li>
                    Opdrachtgever zorgt voor een actief e-mailadres en controleert regelmatig zijn
                    spamfilter. Louén mag ervan uitgaan dat berichten die naar het laatst opgegeven
                    adres zijn verstuurd, opdrachtgever bereiken.
                  </li>
                  <li>
                    Berichten via WhatsApp of een vergelijkbare app dienen alleen voor praktische
                    afstemming en zijn geen volledig juridisch advies, tenzij Louén dat
                    uitdrukkelijk schriftelijk bevestigt.
                  </li>
                  <li>
                    Louén kan niet garanderen dat elektronische communicatie veilig of ongestoord
                    verloopt. Zij is niet aansprakelijk voor storingen of verlies daarvan, behalve
                    als artikel 14 lid 4 van toepassing is.
                  </li>
                </OL>
              </Article>

              <Article number={8} title="Tarieven en pakketten">
                <OL>
                  <li>
                    Tenzij anders is overeengekomen, rekent Louén een uurtarief van € 99,00
                    exclusief btw (€ 119,79 inclusief 21% btw). Louén kan ook een vaste prijs, een
                    voorschot of een pakket afspreken.
                  </li>
                  <li>
                    Prijzen voor zakelijke opdrachtgevers zijn exclusief btw. Aan consumenten
                    vermeldt Louén prijzen inclusief btw, of vermeldt zij uitdrukkelijk beide
                    bedragen.
                  </li>
                  <li>
                    Een vaste prijs geldt voor de werkzaamheden die in de opdrachtbevestiging
                    staan. Alle andere werkzaamheden zijn meerwerk (artikel 13).
                  </li>
                  <li>
                    Pakketten zijn bedoeld voor zakelijke opdrachtgevers. Een pakket bestaat uit
                    een aantal uren dat opdrachtgever binnen drie (3) maanden na de overeengekomen
                    startdatum kan gebruiken. Uren die na die periode niet zijn gebruikt, vervallen
                    zonder recht op terugbetaling. Extra uren worden tegen het dan geldende
                    uurtarief afzonderlijk in rekening gebracht.
                  </li>
                  <li>
                    Louén kan haar tarieven jaarlijks wijzigen. Een wijziging geldt niet voor een
                    overeengekomen vaste prijs of een pakket dat al is afgenomen. Een consument kan
                    de overeenkomst opzeggen als Louén het tarief binnen drie maanden na het
                    sluiten van de overeenkomst verhoogt. Een prijsverhoging aan een consument na
                    die periode kondigt Louén schriftelijk aan, en de consument kan de
                    overeenkomst dan binnen dertig (30) dagen na de aankondiging opzeggen.
                  </li>
                  <li>
                    Louén mag noodzakelijke externe kosten, zoals griffierecht, deurwaarderskosten,
                    reis- en parkeerkosten en kosten voor stukken, doorberekenen. Zij meldt dat
                    vooraf als het om een substantieel bedrag gaat.
                  </li>
                  <li>
                    Blijkt tijdens de uitvoering dat de omvang van de werkzaamheden aanmerkelijk
                    groter is dan redelijkerwijs te voorzien was, dan informeert Louén
                    opdrachtgever daarover zo snel mogelijk.
                  </li>
                  <li>
                    Een raming of schatting van uren of kosten is een indicatie en geen vaste
                    prijs, tenzij Louén die uitdrukkelijk schriftelijk als vaste prijs bevestigt.
                  </li>
                </OL>
              </Article>

              <Article number={9} title="Facturering, betaling en incassokosten">
                <OL>
                  <li>
                    Louén stuurt facturen digitaal, tenzij anders is overeengekomen. Zij mag een
                    voorschot vragen vóór zij met de werkzaamheden begint of verdergaat. Een
                    voorschot wordt verrekend met de eindfactuur. Een voorschot dat de totale
                    kosten te boven gaat, betaalt zij terug.
                  </li>
                  <li>
                    De betalingstermijn is veertien (14) dagen na factuurdatum, tenzij schriftelijk
                    anders is overeengekomen.
                  </li>
                  <li>
                    Een zakelijke opdrachtgever betaalt zonder korting, opschorting of verrekening.
                    Een consument behoudt zijn wettelijke bevoegdheden tot opschorting en
                    verrekening.
                  </li>
                  <li>
                    Betaalt opdrachtgever niet binnen de betalingstermijn, dan is hij in verzuim.
                    Bij een consument stuurt Louén eerst een schriftelijke aanmaning met een
                    betalingstermijn van ten minste veertien (14) dagen, die ingaat op de dag na
                    ontvangst van de aanmaning. Bij een zakelijke opdrachtgever treedt het verzuim
                    in na het verstrijken van de betalingstermijn, zonder dat een ingebrekestelling
                    nodig is.
                  </li>
                  <li>
                    Vanaf het verzuim is opdrachtgever de wettelijke rente verschuldigd: de
                    wettelijke rente voor niet-handelstransacties (artikel 6:119 BW) bij een
                    consument en de wettelijke handelsrente (artikel 6:119a BW) bij een zakelijke
                    opdrachtgever die handelt in de uitoefening van een beroep of bedrijf.
                  </li>
                  <li>
                    Is opdrachtgever in verzuim, dan komen de buitengerechtelijke incassokosten
                    voor zijn rekening. Deze worden berekend volgens het Besluit vergoeding voor
                    buitengerechtelijke incassokosten, met een minimum van € 40,00. Een consument
                    is deze kosten pas verschuldigd nadat hij een aanmaning als bedoeld in lid 4
                    heeft ontvangen en de termijn daarvan ongebruikt is verstreken (artikel 6:96
                    lid 6 BW). Dit laat het recht van Louén op vergoeding van gerechtelijke kosten
                    en proceskosten onverlet.
                  </li>
                  <li>
                    Een betaling gaat eerst naar de verschuldigde kosten en rente, daarna naar de
                    oudste openstaande factuur, ook als opdrachtgever iets anders aangeeft.
                  </li>
                </OL>
              </Article>

              <Article number={10} title="Herroepingsrecht van de consument">
                <OL>
                  <li>Dit artikel geldt alleen als een consument de overeenkomst met Louén op afstand sluit.</li>
                  <li>
                    De consument kan de overeenkomst binnen veertien (14) dagen zonder opgave van
                    redenen herroepen (artikel 6:230o BW). De termijn gaat in op de dag na het
                    sluiten van de overeenkomst.
                  </li>
                  <li>
                    De consument herroept door een ondubbelzinnige verklaring aan Louén,
                    bijvoorbeeld per e-mail aan info@louenjuristen.nl. Hij kan daarvoor het
                    modelformulier in de bijlage gebruiken, maar hoeft dat niet. Het volstaat de
                    verklaring te verzenden vóór de termijn van veertien dagen is verstreken.
                  </li>
                  <li>
                    Wil de consument dat Louén al tijdens de bedenktijd begint, dan vraagt Louén
                    hem dat uitdrukkelijk te bevestigen. Herroept hij daarna, dan betaalt hij een
                    evenredig deel van de prijs voor wat Louén op dat moment al heeft verricht,
                    afgezet tegen alles wat is overeengekomen.
                  </li>
                  <li>
                    Heeft Louén de werkzaamheden volledig uitgevoerd nadat de consument daarom
                    uitdrukkelijk heeft verzocht en hij heeft erkend dat hij zijn herroepingsrecht
                    verliest zodra de dienst volledig is uitgevoerd, dan kan hij niet meer
                    herroepen.
                  </li>
                  <li>
                    Louén betaalt wat de consument heeft betaald, na aftrek van het bedrag dat
                    volgens lid 4 verschuldigd is, onverwijld terug en uiterlijk binnen veertien
                    (14) dagen nadat zij de herroeping heeft ontvangen (artikel 6:230r BW).
                  </li>
                </OL>
              </Article>

              <Article number={11} title="Opzegging, opschorting en beëindiging">
                <OL>
                  <li>
                    Opdrachtgever kan de overeenkomst op elk moment schriftelijk opzeggen (artikel
                    7:408 lid 1 BW). Een consument is daarvoor geen schadevergoeding verschuldigd
                    (artikel 7:408 lid 3 BW). Opdrachtgever betaalt in alle gevallen voor de
                    werkzaamheden die Louén tot de opzegging heeft verricht, en voor de kosten die
                    zij heeft gemaakt (artikelen 7:406 en 7:411 BW).
                  </li>
                  <li>
                    Zegt een zakelijke opdrachtgever op, dan kan Louén aanspraak maken op loon dat
                    zij door de opzegging misloopt, voor zover dat redelijk is. Voor een pakket
                    geldt dat ongebruikte uren niet worden terugbetaald.
                  </li>
                  <li>
                    Louén kan de overeenkomst alleen opzeggen als daar een gewichtige reden voor is
                    (artikel 7:408 lid 2 BW). Daarvan is bijvoorbeeld sprake als:
                    <SubOL>
                      <li>opdrachtgever zijn betalingsverplichtingen na een aanmaning niet nakomt;</li>
                      <li>opdrachtgever ondanks een verzoek geen of onvoldoende medewerking of informatie geeft;</li>
                      <li>het vertrouwen tussen partijen ernstig is verstoord;</li>
                      <li>
                        voortzetting in strijd zou zijn met de wet, de openbare orde of de goede
                        zeden, of een belangenconflict oplevert;
                      </li>
                      <li>
                        opdrachtgever Louén aan een aanwijzing houdt waartoe zij op redelijke
                        gronden niet bereid is (artikel 7:402 lid 2 BW).
                      </li>
                    </SubOL>
                  </li>
                  <li>
                    Louén mag de werkzaamheden opschorten als opdrachtgever in verzuim is met
                    betaling van een factuur of voorschot, of als opdrachtgever zijn verplichtingen
                    uit artikel 6 niet nakomt. Louén kondigt de opschorting vooraf aan en benoemt
                    de gevolgen voor lopende termijnen.
                  </li>
                  <li>
                    Bij beëindiging door Louén zorgt zij ervoor dat opdrachtgever in redelijkheid
                    in staat blijft om elders hulp te zoeken, en geeft zij dossierstukken op
                    verzoek af.
                  </li>
                </OL>
              </Article>

              <Article number={12} title="Annulering en verplaatsing van afspraken">
                <OL>
                  <li>
                    Een betaald gesprek kan kosteloos worden geannuleerd of verplaatst tot
                    uiterlijk vierentwintig (24) uur vóór aanvang.
                  </li>
                  <li>
                    Bij latere annulering of niet verschijnen mag Louén de gereserveerde tijd in
                    rekening brengen tegen het overeengekomen tarief, met een maximum van het
                    bedrag voor de gereserveerde tijd. Een gratis kennismakingsgesprek wordt niet
                    in rekening gebracht.
                  </li>
                  <li>Louén kan afzien van deze kosten bij aantoonbare overmacht aan de kant van opdrachtgever.</li>
                  <li>
                    Louén mag een afspraak om onvoorziene redenen verplaatsen en biedt dan zo snel
                    mogelijk een nieuwe afspraak aan.
                  </li>
                </OL>
              </Article>

              <Article number={13} title="Meerwerk en aanvullende opdrachten">
                <OL>
                  <li>Werkzaamheden die buiten de overeengekomen opdracht vallen, zijn meerwerk.</li>
                  <li>
                    Louén voert meerwerk uit na overleg en akkoord van opdrachtgever, behalve als
                    onmiddellijke uitvoering nodig is om schade of het verlies van een recht te
                    voorkomen. In dat geval informeert zij opdrachtgever zo snel mogelijk.
                  </li>
                  <li>Meerwerk wordt in rekening gebracht tegen het uurtarief, tenzij een andere prijs is overeengekomen.</li>
                  <li>
                    Aanvullende opdrachten of instructies per e-mail, telefoon of app gelden als
                    opdracht zodra Louén ze schriftelijk heeft bevestigd.
                  </li>
                </OL>
              </Article>

              <Article number={14} title="Aansprakelijkheid">
                <OL>
                  <li>
                    Louén is alleen aansprakelijk voor schade die het directe gevolg is van een
                    tekortkoming die aan haar kan worden toegerekend.
                  </li>
                  <li>
                    Louén heeft een beroepsaansprakelijkheidsverzekering (ING
                    Beroepsaansprakelijkheidsverzekering, verzekeraar Allianz Nederland
                    Schadeverzekering). De aansprakelijkheid van Louén is beperkt tot het bedrag dat
                    de verzekeraar in het betreffende geval uitkeert, vermeerderd met het eigen
                    risico. Het verzekerde bedrag is € 250.000 per aanspraak en € 500.000 per
                    verzekeringsjaar. Keert de verzekeraar om welke reden dan ook niet uit, dan is
                    de aansprakelijkheid beperkt tot het bedrag van het honorarium (exclusief btw)
                    dat Louén voor de betreffende opdracht heeft ontvangen.
                  </li>
                  <li>
                    Louén is niet aansprakelijk voor indirecte schade van een zakelijke
                    opdrachtgever, zoals gevolgschade, gemiste omzet of winst, en gederfde
                    besparingen.
                  </li>
                  <li>
                    De beperkingen in dit artikel gelden niet bij opzet of bewuste roekeloosheid
                    van Louén, en ook niet voor zover de wet dat niet toestaat.
                  </li>
                  <li>
                    Louén is niet aansprakelijk voor schade die ontstaat doordat opdrachtgever
                    onjuiste of onvolledige informatie heeft gegeven of stukken te laat heeft
                    aangeleverd, voor de uitkomst van een procedure of onderhandeling, of voor het
                    handelen of nalaten van de wederpartij of van andere derden die geen
                    hulppersoon van Louén zijn.
                  </li>
                  <li>
                    De beperkingen in dit artikel gelden ook voor de derden die Louén bij de
                    uitvoering inschakelt en voor wie zij aansprakelijk is.
                  </li>
                  <li>
                    Opdrachtgever meldt een tekortkoming binnen bekwame tijd nadat hij die heeft
                    ontdekt of had kunnen ontdekken. Een vordering van een zakelijke opdrachtgever
                    tot vergoeding van schade vervalt twaalf (12) maanden nadat hij de schade en de
                    aansprakelijkheid van Louén kende of redelijkerwijs kon kennen, tenzij hij
                    binnen die termijn een procedure is begonnen. Voor een consument geldt de
                    wettelijke verjaringstermijn.
                  </li>
                  <li>
                    Adviezen en stukken van Louén zijn alleen voor opdrachtgever bedoeld. Derden
                    kunnen daar geen rechten aan ontlenen.
                  </li>
                </OL>
              </Article>

              <Article number={15} title="Overmacht">
                <OL>
                  <li>
                    Louén is niet aansprakelijk voor een tekortkoming die niet aan haar kan worden
                    toegerekend (artikel 6:75 BW), zoals ziekte, storingen in internet of
                    systemen, overheidsmaatregelen, of het niet beschikbaar zijn van derden.
                  </li>
                  <li>
                    Duurt de overmacht langer dan dertig (30) dagen, dan kunnen beide partijen de
                    overeenkomst schriftelijk beëindigen. Opdrachtgever betaalt dan voor de
                    werkzaamheden die tot dat moment zijn verricht.
                  </li>
                </OL>
              </Article>

              <Article number={16} title="Geheimhouding">
                <OL>
                  <li>
                    Louén behandelt alle vertrouwelijke informatie die zij van opdrachtgever
                    krijgt, strikt vertrouwelijk, ook na het einde van de overeenkomst.
                  </li>
                  <li>
                    Zij gebruikt die informatie alleen voor de uitvoering van de opdracht en
                    verstrekt haar niet aan derden, behalve als:
                    <SubOL>
                      <li>opdrachtgever daarvoor toestemming heeft gegeven;</li>
                      <li>de wet of een rechterlijke uitspraak daartoe verplicht; of</li>
                      <li>
                        het nodig is voor de uitvoering van de opdracht, bijvoorbeeld bij het
                        inschakelen van een deurwaarder of advocaat.
                      </li>
                    </SubOL>
                  </li>
                  <li>
                    Opdrachtgever behandelt vertrouwelijke informatie over de werkwijze, tarieven,
                    modellen en documenten van Louén eveneens vertrouwelijk.
                  </li>
                </OL>
              </Article>

              <Article number={17} title="Intellectuele eigendom">
                <OL>
                  <li>
                    Alle rechten van intellectuele eigendom op documenten, modellen, teksten en
                    werkwijzen die Louén maakt, blijven bij Louén.
                  </li>
                  <li>
                    Opdrachtgever mag deze stukken gebruiken voor het doel van de opdracht.
                    Verveelvoudigen, openbaar maken of aan derden verstrekken voor een ander doel
                    mag alleen met schriftelijke toestemming van Louén.
                  </li>
                </OL>
              </Article>

              <Article number={18} title="Privacy en persoonsgegevens">
                <OL>
                  <li>
                    Louén is verwerkingsverantwoordelijke en verwerkt persoonsgegevens volgens de
                    Algemene verordening gegevensbescherming (AVG) en de Uitvoeringswet AVG.
                  </li>
                  <li>
                    Zij verwerkt persoonsgegevens voor het uitvoeren van de overeenkomst, de
                    communicatie, de facturering en administratie, het voldoen aan wettelijke
                    verplichtingen en het behartigen van haar gerechtvaardigde belangen. Bijzondere
                    persoonsgegevens verwerkt zij alleen als dat nodig is voor de opdracht en
                    daarvoor een wettelijke grondslag bestaat.
                  </li>
                  <li>
                    Louén neemt passende technische en organisatorische maatregelen. Schakelt zij
                    verwerkers in, dan sluit zij met hen een verwerkersovereenkomst. Louén geeft
                    persoonsgegevens niet door buiten de Europese Economische Ruimte, behalve als
                    de AVG dat toestaat.
                  </li>
                  <li>
                    Opdrachtgever heeft recht op inzage, correctie, verwijdering, beperking,
                    overdracht en bezwaar, voor zover de wet dat toekent. Een verzoek daartoe is
                    kosteloos, behalve in de gevallen die de AVG noemt. Opdrachtgever kan ook een
                    klacht indienen bij de Autoriteit Persoonsgegevens.
                  </li>
                  <li>
                    Louén informeert opdrachtgever zonder onredelijke vertraging over een datalek
                    dat voor hem een hoog risico meebrengt.
                  </li>
                  <li>Meer informatie staat in de privacyverklaring van Louén op haar website.</li>
                </OL>
              </Article>

              <Article number={19} title="Dossier en bewaartermijnen">
                <OL>
                  <li>
                    Louén bewaart het dossier vijf (5) jaar na het einde van de opdracht. Gegevens
                    die zij op grond van de wet langer moet bewaren, zoals de financiële
                    administratie (zeven jaar), bewaart zij zo lang als de wet voorschrijft.
                  </li>
                  <li>
                    Opdrachtgever kan binnen vijf jaar na het einde van de opdracht afgifte van de
                    stukken uit het dossier vragen (artikel 7:412 BW). Een afschrift is kosteloos,
                    tenzij het verzoek kennelijk ongegrond of buitensporig is. Dan mag Louén
                    redelijke kosten rekenen.
                  </li>
                  <li>
                    Originele stukken van opdrachtgever geeft Louén op verzoek terug. Haalt
                    opdrachtgever ze na afloop van de opdracht niet binnen redelijke tijd op, dan
                    mag Louén ze, na een laatste schriftelijke waarschuwing, vernietigen.
                  </li>
                  <li>
                    Louén bewaart digitale dossiers bij zorgvuldig gekozen dienstverleners die
                    passende beveiliging bieden en vernietigt ze na de bewaartermijn, tenzij de wet
                    iets anders voorschrijft.
                  </li>
                </OL>
              </Article>

              <Article number={20} title="Klachten">
                <OL>
                  <li>
                    Heeft opdrachtgever een klacht over de dienstverlening, dan meldt hij die
                    schriftelijk en zo snel mogelijk bij Louén via info@louenjuristen.nl.
                  </li>
                  <li>
                    Louén bevestigt de klacht binnen vijf (5) werkdagen en reageert inhoudelijk
                    binnen vier (4) weken. Kan zij die termijn niet halen, dan laat zij dat binnen
                    die termijn weten, met de termijn waarbinnen opdrachtgever een reactie kan
                    verwachten.
                  </li>
                  <li>
                    Komen partijen er samen niet uit, dan kunnen zij het geschil voorleggen aan de
                    bevoegde rechter (artikel 22). Partijen kunnen ook afspreken eerst een mediator
                    in te schakelen.
                  </li>
                </OL>
              </Article>

              <Article number={21} title="Wijziging van de voorwaarden">
                <OL>
                  <li>
                    Louén kan deze voorwaarden wijzigen. De versie die geldt op het moment dat de
                    overeenkomst tot stand komt, blijft van toepassing op die overeenkomst.
                  </li>
                  <li>
                    Voor een overeenkomst met een consument die langer duurt dan drie (3) maanden
                    mag Louén een wijziging alleen doorvoeren als zij die ten minste dertig (30)
                    dagen vooraf schriftelijk aankondigt, en de consument de overeenkomst voor het
                    ingaan van de wijziging kosteloos kan opzeggen.
                  </li>
                </OL>
              </Article>

              <Article number={22} title="Toepasselijk recht en bevoegde rechter">
                <OL>
                  <li>Op de overeenkomst en deze voorwaarden is uitsluitend Nederlands recht van toepassing.</li>
                  <li>
                    Geschillen met een zakelijke opdrachtgever worden voorgelegd aan de bevoegde
                    rechter van de rechtbank Rotterdam, tenzij de wet een andere rechter aanwijst.
                  </li>
                  <li>Geschillen met een consument worden voorgelegd aan de volgens de wet bevoegde rechter.</li>
                </OL>
              </Article>

              <div className="pt-10">
                <h2 className="font-display text-xl text-ink sm:text-2xl">
                  Bijlage &ndash; Modelformulier voor herroeping
                </h2>
                <div className="mt-5 space-y-3 text-[0.95rem] leading-relaxed text-graphite">
                  <p>
                    Vul dit formulier alleen in en stuur het alleen terug als u de overeenkomst
                    wilt herroepen.
                  </p>
                  <div className="rounded-2xl border border-line bg-beige/30 p-6 space-y-2">
                    <p>Aan: Louén Juristenkantoor, Sportlaan 61, 3135 GS Vlaardingen, info@louenjuristen.nl</p>
                    <p>
                      Ik deel u hierbij mede dat ik mijn overeenkomst betreffende de levering van
                      de volgende dienst herroep: &hellip;
                    </p>
                    <p>Gesloten op: &hellip;</p>
                    <p>Naam consument: &hellip;</p>
                    <p>Adres consument: &hellip;</p>
                    <p>Handtekening (alleen bij indiening op papier): &hellip;</p>
                    <p>Datum: &hellip;</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
