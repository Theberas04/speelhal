# Kaartspelen volgens hun eigen regels

Verslag van de herbouw van de groep `kaartspel` uit `werk.json`. Elk spel dwingt nu zijn eigen
echte kaartspelregels af in plaats van een omgedoopte variant.

## Wat er nu echt in zit

| spel | id('s) | wat de code echt afdwingt |
| --- | --- | --- |
| Klaverjassen | `klaverjassen-met-troefkeuze`, `klaverjassen-in-tweetallen`, `klaverjassen-voor-beginners` | 4 spelers, 2 paren, 8 kaarten; troefkeuze; **verplicht kleur bekennen**; **roem** (stuk 20, driekaart 20, vierkaart 50, vier gelijken 100, vier boeren 200); puntentelling per slag (A11/T10/H4/V3/B2; troefboer 20, troefnegen 14); laatste slag 10 |
| Klaverjassen met drie | `klaverjassen-met-drie` | 3 spelers, 10 kaarten, ieder voor zich, troef naar keuze, zelfde roem en puntentelling |
| Hartenjagen | `hartenjagen-met-drie`, `hartenjagen-met-drie-spelers` | 52 kaarten (2♣ eruit), 17 kaarten pp; elke harten 1 strafpunt, **schoppenvrouw 13**; **schieten van de maan** (alles gepakt = 0 voor jou, 26 voor de rest); verplicht kleur bekennen |
| Schoppenjagen / Ruitenjagen | `schoppenjagen`, `ruitenjagen` | idem met schoppen resp. ruiten als strafkleur en de dame van die kleur op 13 |
| Whist | `whist` | 4 spelers, 2 teams, 13 kaarten; troef uit de omgedraaide kaart; verplicht kleur bekennen; slagen boven zes tellen |
| Boerenbridge | `boerenbridge`, `boerenbridge-met-bieden` | rondes met oplopende en aflopende handen; **bieden** van je slagen per ronde; troef per ronde; verplicht kleur bekennen; juiste bod = 10 + 3×bod, fout = −3 per slag verschil |
| Bridgedrive | `bridgedrive` | biedronde (7–13 slagen + troefkleur), verplicht kleur bekennen, contract halen |
| Rikken | `rikken` | 4 spelers, 2 paren, 13 kaarten; **de rikker kiest troef** en moet met de maat 8 van de 13 slagen halen; verplicht kleur bekennen |
| Rummy / Canasta / Duizendpoot / Jokeren | `rummy`, `canasta-lite`, `duizendpoot`, `jokeren`, `jokeren-met-kaarten`, `jokeren-met-straatjes` | sets (gelijke waarde) en rijen (opeenvolgend, zelfde kleur) van 3+; **joker wild** (vult gaten en sets); **aanleggen bij bestaande tafels**; **uitgaan met de laatste kaart** |
| Jokeren met stenen | `jokeren-met-stenen` | zoals Rummikub: genummerde stenen 1–13 in vier kleuren (twee sets) + jokers, zelfde meld- en aanlegregels |
| Mahjong solitaire | `mahjong-solitaire`, `mahjong-met-seizoenen`, `mahjong-tegen-de-klok` | gelaagde opstelling; **alleen vrije stenen** (links óf rechts open én niet bedekt) mogen weg; **seizoenen en bloemen als eigen combinatie**; winst als alles weg is; herschudden als er geen zet meer is |
| Mahjong verbinden | `mahjong-verbinden` | verbind gelijke stenen met een pad van hoogstens twee bochten door lege vakjes |
| Poker (Texas hold'em) | `poker-texas-hold-em` | 2 eigen + 5 tafelkaarten, echte handwaarden uit 5 van 7, inzetten naar de pot, uitbetaling |
| Poker (draw) | `poker-five-card-draw`, `poker-vijf-kaarten`, `poker-met-zeven-kaarten` | echte kaartwaarden, ruilen, beste vijf, uitbetaling |
| Blackjack | `blackjack`, `blackjack-met-splitsen`, `blackjack-met-verdubbelen` | echte kaartwaarden (azen 1/11), dealer stopt op 17, **blackjack 3:2**, **splitsen** resp. **verdubbelen** |
| Baccarat | `baccarat` | tien/B/V/H = 0; **echte derde-kaartregel**; uitbetaling speler 1:1, bankier 0,95:1, gelijk 8:1 |
| Oorlog | `oorlog`, `oorlog-met-jokers`, `oorlogje` | hoogste kaart wint; bij gelijk een **oorlog** (drie gedekt + een open); jokers verslaan alles |
| Pesten | `pesten-met-regels`, `pesten-met-stapels`, `pesten-zonder-regels` | 2 = pak 2, 7 = kleven, 8 = wachten, aas = richting om, boer = kleur kiezen, joker = pak 5; **stapelen** van pakkaarten; `zonder-regels` = alleen kleur/getal |
| Zevenen | `zevenen` | Fan Tan: bouw per kleur vanuit de 7 naar het aas en de heer; verplicht spelen als het kan |
| Honderdzevenen | `honderdzevenen` | tel de kaartwaarden op naar precies 107; 10 = ±10, aas = +1/+11, B/V/H = 0, joker draait de cijfers om |

## Eerlijker namen

Er is geen enkel spel hernoemd: elke naam dekt nu de regel die de code afdwingt. Voorbeelden die
eerder te veel beloofden en nu kloppen: `klaverjassen-*` dwingt echt kleur bekennen, roem en de
klaverjaspunten af; `hartenjagen-*` en `schoppenjagen`/`ruitenjagen` hebben echte strafpunten en
schieten van de maan; `pesten-met-stapels` stapelt de pakkaarten; `mahjong-solitaire` laat alleen
vrije stenen weg en kent seizoenen/bloemen als eigen combinatie.

Twee spelers zijn bewust **korter gehouden** dan het volledige spel, maar volgen nog steeds de
eigen regels die sectie 6 van de opdracht eist:

- **Bridgedrive** doet de biedronde (contract 7–13 + troefkleur), verplicht kleur bekennen en het
  contract halen, maar speelt zonder blinde dummy. Dat is precies wat de opdracht vraagt
  ("bieden waar van toepassing, kleur bekennen, slagen tellen").
- **Honderdzevenen** is geen gangbaar kaartspel met vaste regels; het spel telt de kaartwaarden op
  naar precies 107 (10 = ±10, aas = +1/+11, B/V/H = 0, joker draait de cijfers om) en heeft zo een
  eigen, kloppend spelverloop.

## Niet aangeraakt (overlap met andere groepen)

Vijf id's staan ook in de groepen `dobbel`, `patience` of zijn arcade en horen daar thuis:
`dobbelpoker`, `dobbelpoker-met-drie-worpen` (dobbelstenen), `patience-duizendpoot`,
`patience-oorlogspatience` (patience) en `luchtballonnen-prikken` (arcade). Die zijn hier met rust
gelaten; hun eigen groepsbouwer is verantwoordelijk. Alle vijf halen wel de controle.

## Controle

- `node --check games/<id>/spel.js` voor alle veertig herschreven spellen: geldig.
- `python3 scripts/controle-spellen.py 8232 --alleen <ids> --geen-beelden`: 40 van 40 zonder fouten.
- Eigen tests in `/tmp` spelen elk spel via zijn eigen functies door en controleren de puntentelling
  (onder andere: klaverjaspunten en roem, jagen-strafpunten, mahjong vrije-stenenregel,
  pokerhandwaarden, blackjack-azen, baccarat derde-kaartregel, rummy-meldingen en aanleggen).
