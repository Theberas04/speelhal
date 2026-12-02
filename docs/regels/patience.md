# Patience / solitaire: de 28 varianten en hun eigen echte regels

Deze map hoort bij de opdracht "bouw alles volgens de eigen regels". De groep
`patience` uit `werk.json` (28 spellen) is herschreven zodat elk spel zijn eigen
opstelling, eigen verplaatsregels en eigen winstvoowaarde afdwingt -- geen
gedeelde Klondike-motor met een andere naam.

Elk `spel.js` is nog steeds één zelfstandige IIFE in `'use strict'`, tekent in
`#vlak`, meldt `Speelhal.bezig`/`Speelhal.klaar` en zet `window.spelOpnieuw`.
De regelkern (`SPEL`) staat los van de DOM, met `nieuw(zaad)`, `zet`,
`zetten`, `bronbaar`, `klaar`; via `module.exports = SPEL` speelt de test in
Node het spel via zijn eigen zetfuncties uit. Het schudden is een eerlijke
Fisher-Yates met een Mulberry32-zaadje, dus met een vast zaadje is de stand
herhaalbaar.

## De varianten

| id | echte spel | eigen opstelling | eigen verplaatsregels | winst |
|---|---|---|---|---|
| klondike | Klondike (één kaart) | 7 kolommen 1..7, 1 open per kolom, 24 in de stapel | aflopend, afwisselende kleur; leeg vak = heer; één kaart per keer | 52 op de vier fundamenten |
| klondike-met-drie-kaarten | Klondike (drie kaarten) | idem | idem, maar drie kaarten per keer omdraaien | idem |
| patience-klondike-met-een-kaart | Klondike (één kaart) | idem | idem, één kaart per keer | idem |
| patience-solitaire | Klondike, één pas | idem | idem, maar de stapel mag maar één keer rond | idem |
| patience-klondike-groot | Freecell | 8 open kolommen (4×7 + 4×6), 4 vrije vakjes | aflopend afwisselende kleur; vakje houdt één kaart | idem |
| yukon | Yukon | 7 open kolommen, alle 52 kaarten, geen stapel | elke kaart + alles erboven verhuist vrij; aflopend afwisselende kleur; leeg vak = elke kaart | idem |
| patience-russisch | Russisch patience | idem Yukon | verhuist vrij, maar bouwt alleen in dezelfde soort | idem |
| canfield-patience | Canfield | 13-kaart hulpstapel, 1 basiskaart op het fundament, 4 kolommen | aflopend afwisselende kleur; leeg vak vult uit de hulpstapel; reeks loopt rond (K→A) | idem |
| patience-canfield-met-hulpstapel | Canfield (één kaart) | idem | idem, één kaart per keer draaien | idem |
| beecher-patience | Westcliff | 10 kolommen van 3 (2 dicht, 1 open), 22 in de stapel | aflopend afwisselende kleur; reeksen verhuizen samen; leeg vak = elke kaart | idem |
| patience-beecher | Easthaven | 7 kolommen van 3, daarna rijen van 7 | idem; leeg vak = heer; deel een nieuwe rij als je vastzit | idem |
| bristol-patience | Bristol | 8 waaiers van 3 + 3 reserve-stapels | alleen bovenste kaart; aflopend in elke soort; heer mag een leeg vak | 52 op de fundamenten |
| patience-bristol | Bristol (streng) | idem | idem, maar een leeg vak blijft leeg | idem |
| king-albert | King Albert | 9 kolommen 1..9, 7 vrije reservekaarten | één kaart per keer; aflopend afwisselende kleur; leeg vak = elke kaart | idem |
| patience-king-albert | King Albert met reeksen | idem | idem, maar reeksen verhuizen als je genoeg lege kolommen hebt | idem |
| patience-napoleon | Napoleon | basiskaart op het fundament, 8 kolommen van ±5, 2 reservepalen | op of af in dezelfde soort; leeg vak = elke kaart; reeks loopt rond | idem |
| patience-oorlogspatience | Veertig rovers (Forty Thieves) | 2 dekken, 10 kolommen van 4, 8 fundamenten | aflopend in dezelfde soort; één kaart per keer; één pas door de stapel | 104 op de acht fundamenten |
| patience-duizendpoot | Schorpioen (Scorpion) | 7 kolommen van 7 (eerste vier met 3 dicht), 3 reservekaarten | elke kaart + alles erboven; aflopend in dezelfde soort; leeg vak = heer | 4 complete reeksen heer→aas |
| patience-fortuin | Fortuin (Fortune's Favour) | 4 azen als fundament, 12 kolommen van 1 | aflopend in dezelfde soort; leeg vak vult uit afleg/stapel | 52 op de fundamenten |
| patience-spinnenweb | Spider | 2 dekken, 10 kolommen (4×6 + 6×5), 50 in de stapel | bouwt op elke kaart één hoger; alleen reeksen van één soort verhuizen samen | 8 reeksen heer→aas |
| patience-piramide-met-twee-kaarten | Piramide | piramide van 28 kaarten (1..7), 24 in de voorraad | twee vrije kaarten die samen dertien zijn; een heer mag alleen weg | piramide leeg |
| patience-aces-up | Aces Up | vier stapels, de rest in de stapel | gooi een bovenste kaart weg als een hogere kaart van dezelfde soort bovenop een andere stapel ligt; aas is hoog | alleen de vier azen over |
| accordion-patience | Accordion | 52 stapels van één kaart | schuif één of drie stapels naar links bij gelijke soort of waarde | alles op één stapel |
| monte-carlo-patience | Monte Carlo | 5×5 van 25 kaarten, rest in de hand | klik buren van gelijke waarde weg; bord schuift samen; schud opnieuw als je vastzit | alle 52 kaarten weg |
| patience-oplopend | Golf | 7 kolommen van 5, 1 op de afleg, 16 in de stapel | bouw op of af met één (geen kleur, geen rondloop) op de aflegstapel | alle kolommen leeg |
| patience-van-de-dag | Klondike van de dag | idem Klondike (één kaart) | idem; het zaadje is de datum | idem |
| tijdrace-patience | Klondike tegen de klok | idem Klondike (één kaart) | idem; speel het snel uit | idem |
| torens-patience | Belegerde burcht (Beleaguered Castle) | 4 azen in het midden, 8 rijen van 6 | één kaart per keer; aflopend in elke soort; leeg vak = elke kaart | idem |

## Eerlijker namen

Een paar id's beloofden een spel dat niet bestaat of dubbel was; die kregen een
eerlijker naam in `spel.json` (de mapnaam blijft gelijk):

- `patience-klondike-groot` -> **Freecell** (de oude "groot met twee jokers" was geen echt spel)
- `beecher-patience` -> **Westcliff** en `patience-beecher` -> **Easthaven** (Beecher is niet gedocumenteerd; Westcliff en Easthaven zijn de echte, verwante spellen)
- `patience-oorlogspatience` -> **Veertig rovers** (Forty Thieves / Napoleon at St Helena)
- `patience-duizendpoot` -> **Schorpioen** (Scorpion)
- `patience-spinnenweb` -> **Spider**
- `patience-oplopend` -> **Golf**
- `tijdrace-patience` -> **Klondike tegen de klok**
- `torens-patience` -> **Belegerde burcht** (Beleaguered Castle)

Let op: sommige id's beschrijven hetzelfde echte spel en blijven bestaan:
`klondike` / `patience-klondike-met-een-kaart` (beide Klondike met één kaart),
en `beecher`, `bristol` en `king-albert` hadden elk al een dubbel id. Waar de
bronnen twee huisregels kennen, verschillen de twee bestanden echt (bijvoorbeeld
Bristol met of zonder heer in een leeg vak; King Albert streng of met reeksen).

## Controle en test

```bash
cd /home/hermes/speelhal
for id in <de 28 id's>; do node --check games/$id/spel.js; done
python3 engine/server.py --poort 8232 &        # server
python3 scripts/controle-spellen.py --alleen <de 28 id's> --geen-beelden
node /tmp/sp/test_patience.js                  # regelcontroles + uitspeelbaarheid
```

De test speelt elke variant via zijn eigen zetfuncties:
- **regelcontroles**: eigen opstelling en eigen verplaatsregels (paren van
  dertien, aas hoog in Aces Up, alleen reeksen van één soort in Spider,
  vier vrije vakjes in Freecell, heer-wel/heer-niet in Bristol, enz.);
- **uitspeelbaarheid**: met een vast, eerlijk zaadje speelt de oplosser het
  spel uit; voor de moeilijkere/luck-afhankelijke spellen bewijst een
  bijna-klare stand dat de winstvoowaarde en de slotzetten kloppen.

Niet elk schudsel is winbaar -- dat is eigen aan patience -- maar elk spel
volgt wel zijn eigen echte regels en is aantoonbaar uit te spelen.
