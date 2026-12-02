# Schaken en schaakpuzzels: de echte regels

Deze map hoort bij sectie 1 van `README.md`. De 32 spellen van de groep `schaken/check`
zijn herschreven rond één echte schaakmotor. Elk spelbestand `games/<id>/spel.js` bevat
die motor ingebakken (geen imports): legale zetten voor alle stukken, de dubbele
pionstap, **en passant**, promotie (de speler kiest het stuk), **rokade** (kort en lang,
met de juiste voorwaarden) en de Fischer-rokade voor Schaken-960. Een potje eindigt door
**schaakmat**, **pat** of **remise** (vijftigzettenregel, driemaal dezelfde stelling,
te weinig materiaal) — nooit door "de koning slaan". Een koning mag niet in schaak staan
of blijven staan.

## Bewijs

`node docs/regels/schaken-test.js`

Dit haalt de motor uit een spelbestand en bewijst:

- **perft**: beginstand 20 / 400 / 8902 / 197281, stelling 3 (promotie, en passant)
  43238, en de Kiwipete-stelling (rokade, schaak) 97862 — exact de bekende getallen;
- **en passant, rokade, de vier promotiestukken**;
- van elke **matpuzzel** dat de mat in precies het beloofde aantal zetten gedwongen is
  (en niet sneller);
- van elke **tactiekpuzzel** dat de beste zet met duidelijke marge materiaal wint;
- van elke **verdedigingspuzzel** dat er precies één zet is die de dreigende mat voorkomt.

Verder is elke spelstand in een echte browser doorgespeeld
(`scripts/controle-spellen.py`): van de puzzels is de bewezen oplossing aangeklikt en is
nagegaan dat het spel met `Speelhal.klaar({gewonnen:true})` eindigt, en van een volledige
partij (doorgeefschaak) dat een schaakmat correct als winst of verlies wordt gemeld.

## De stellingen

| spel | stelling | belofte |
|---|---|---|
| schaakmat-in-een | Kf6, Dg6 vs Kh8 | mat in 1 |
| schaakmat-in-twee | Kd4, Dd2 vs Kb1 | mat in 2 |
| mat-in-2 | Ke1, Ta1, Tb1 vs Kh8 | mat in 2 (torenladder) |
| schaakpuzzel-mat-in-1 | Ke6, Ta1 vs Kh8, g7, h7 | mat in 1 (achterste rij) |
| schaakpuzzel-mat-in-3 | Kf5, Td1, Tg1 vs Ka5 | mat in 3 |
| schaakpuzzel-torenmat | Tg7, Kg6 vs Kh8 | mat in 2 |
| schaakpuzzel-dame-eindspel | Kg6, Da6 vs Kf8 | mat in 2 |
| schaakpuzzel-loperparen | Lf5, Le3, Kf2 vs Kh1 | mat in 3 |
| schaakpuzzel-pionpromotie | Kf6, Tg1, g7 vs Kh8 | g8=D mat in 1 |
| schaakpuzzel-het-offer | Ka1, Dd5, Ph6 vs Kh8, Tf8, g7, h7 | Dg8+! Txg8 Ph6-f7 mat in 2 |
| schaakpuzzel-de-vork | Ke1, Pd5 vs Ke8, Ta8 | Pd5-c7+ wint de toren |
| schaakpuzzel-de-penning | Kg1, Lb5 vs Ke8, Dd7 | Lb5xd7 wint de dame (penning) |
| schaakpuzzel-de-ontdekking | Kc1, Te3, Le4 vs Kf1, De8, Pc4 | Le4-d3 ontdekt Te3 op de dame |
| schaakmat-voorkomen | Tf5, Kf1 vs Kh1, Dg3, Lh4 | precies één redding (Ke2) |
| schaakpuzzel-verdedigen | Tb8, Kg8 vs Kh6, Dd7, Lb4 | precies één redding (Tb6) |

## Volledige partijen

`schaken-beginner/gevorderd/pasklaar`, `schaken-met-klok`, `schaken-tegen-de-klok`,
`schaken-met-handicap` (zwart zonder dame en toren), `schaak-met-hulpstukken` (wit met
een extra dame en toren), `schaak-met-twee-tegenstanders` (zwart om de beurt door twee
computers gespeeld), `schaakvariant-doorgeefschaak` (twee spelers op één bord),
`schaken-960-fischer-random` (beginopstelling volgens de Fischer-regels: lopers ongelijk
van kleur, koning tussen de torens, rokade naar de gewone velden), `schaken-openingen-leren`
(met openingstip), `schaken-eindspel-oefenen` (koning en dame mat), `toreneindspel`
(koning en toren mat), `pionneneindspel` (breng de pion naar de promotie) en
`pionnenrace-op-het-schaakbord` (wie promoveert eerst) volgen allemaal de echte regels.

Van alle spelnamen is er **geen enkele gewijzigd** — elke belofte is nagekomen.
