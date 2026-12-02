# Dobbelspelen volgens hun eigen regels

Verslag van de herbouw van de groep `dobbel` uit `werk.json`, plus `yacht`
(dat de opdracht bij name noemt: "yahtzee/generala/yacht met dertien vakjes").

## Wat er nu echt in zit

| spel | id | regels |
| --- | --- | --- |
| Yahtzee | `yahtzee` | 5 stenen, 3 worpen, vasthouden, 13 vakjes, bonus 35 bij 63+ in het bovenste blok |
| Yahtzee met bonus | `yahtzee-met-bonus` | idem, met de 63/35-bonus in het vizier |
| Generala | `generala` | idem; het vijf-gelijk-vak heet `generala` |
| Yacht | `yacht` | idem; het vijf-gelijk-vak heet `yacht` |
| Farkle | `farkle` | 6 stenen, opzij leggen, banken pas vanaf 500 punten, farkle = beurtpunten kwijt |
| Farkle met risico | `farkle-met-risico` | als Farkle; drie farkles op rij kosten 1000 punten |
| Dobbelpoker | `dobbelpoker` | 5 stenen, één worp per beurt, echte pokerhanden met vaste waarden |
| Dobbelpoker met drie worpen | `dobbelpoker-met-drie-worpen` | idem, met vasthouden en 3 worpen |
| Mexico | `mexico` | 2 stenen, 3 worpen; Mex (21) > dubbels (honderdtallen) > gewone worpen 65..31 |
| Schip, kapitein en bemanning | `chicane` | 5 stenen, 3 worpen; eerst 6 (schip), dan 5 (kapitein), dan 4 (bemanning); rest = lading |
| Kassie-zes | `knobbelen` | 3 stenen; achtereenvolgens 4, dan 1, dan 6; aantal worpen telt |
| Tienduizend | `honderdduizend` | 6 stenen, als Farkle; open met 500 punten en speel tot 10.000 |

## Eerlijker namen

- **Chicane** is geen dobbelspel (het is een kaartspel/whistterm). Het spel heet nu
  **Schip, kapitein en bemanning** en volgt dat echte dobbelspel.
- **Knobbelen** verwijst vooral naar het kaartspel met slagen raden; de dobbelvorm
  uit de kroeg (kassie-zes) heet nu **Kassie-zes**.
- **Honderdduizend** als dobbelspel bestaat niet; het is de 10.000-familie. Om de
  belofte waar te maken heet het nu **Tienduizend** met een haalbaar doel.

De `id`s en de mappen zijn niet veranderd; alleen `naam`/`uitleg`/`besturing` in
`spel.json` zijn aangepast.

## Controle

- `node --check` op alle twaalf `spel.js`-bestanden: allemaal geldig.
- `python3 scripts/controle-spellen.py 8232 --alleen <de twaalf ids> --geen-beelden`:
  12 van 12 zonder fouten.
- Losse puntentellingstests staan in `/tmp/dobbel-test/test-<id>.js`; alle twaalf
  slagen (o.a. drie zessen = 18 in het vak zessen, kleine straat = 30, driemaal
  worp 4-1-6 bij kassie-zes, Mex boven dubbel zes bij mexico).
