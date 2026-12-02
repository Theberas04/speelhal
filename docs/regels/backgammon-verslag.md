# Verslag: backgammon- en tric-tracgroep (regelsectie 4)

De vijf spellen uit groep `backgammon` in `werk.json` zijn herbouwd naar de **echte
backgammonregels**:

| id | naam nu | kubus |
| --- | --- | --- |
| `backgammon` | Backgammon | nee |
| `backgammon-met-blokken` | Backgammon met blokken | nee |
| `backgammon-met-verdubbelaar` | Backgammon met verdubbelaar | ja |
| `trictrac` | **Backgammon-variant met blokkades** | nee |
| `tric-trac-met-dobbelstenen` | **Backgammon-variant met lat** | nee |

## Waarom tric-trac is omgedoopt

Echt Frans tric-trac is een eigen spel met een eigen bordindeling, eigen puntentelling,
"trictrac"-combinaties, trou madame enzovoort -- dat is niet betrouwbaar in \u00e9\u00e9n keer correct te
bouwen. Zoals de opdracht toestaat zijn beide tric-tracspellen daarom **eerlijk omgedoopt** tot
backgammonvarianten. De `id` blijft gelijk (de URL en de ranglijst blijven werken); alleen de
`naam`, `uitleg` en (bij `tric-trac-met-dobbelstenen`) het onterechte `soort: "kaart"` zijn
aangepast naar `"bord"`.

## Wat de spellen nu afdwingen

- Beginopstelling met 15 stenen per speler (2/5/3/5 zoals de echte opstelling).
- Worp met twee dobbelstenen; dubbel gooien is vier keer zetten.
- Een dam die alleen staat (blot) wordt geslagen en gaat naar de lat; een steen op de lat
  **blokkeert** en moet eerst terugkomen (de lat telt mee).
- Gedwongen zetten: alleen zetten die het maximum aantal dobbelstenen benutten zijn toegestaan
  (kan er maar \u00e9\u00e9n, dan moet die).
- Uitgooien pas als alle stenen in het thuisvak staan; een hogere worp mag worden gebruikt om
  precies uit te gooien (de verste steen eerst).
- Mars telt dubbel, mars gagn\u00e9 drievoudig; de score wordt met de kubuswaarde vermenigvuldigd.
- Verdubbelaar (alleen bij `backgammon-met-verdubbelaar`): aanbieden, aannemen of passen, met een
  echte kubuswaarde in de score.
- Eenvoudige maar eerlijke computerstrategie (slaan en uitgooien wegen zwaar, blots vermijden).

## Controle

- `node --check` op alle vijf bestanden: goed.
- `/tmp/bg_test.js <id>`: speelt de regels door (slaan op de lat, dubbel = vier keer, gedwongen
  zet, uitgooien, mars, kubus) en speelt een hele partij uit: alle vijf groen.
- `python3 scripts/controle-spellen.py 8232 --alleen <de vijf ids> --geen-beelden`: 5 van 5 zonder
  fouten.
