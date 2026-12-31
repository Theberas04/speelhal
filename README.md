# Speelhal

Speelhal is een speelwebsite die je zelf host: een verzameling browserspellen onder één dak, met
een account waarin alles bewaard blijft. Je speelt een potje, de score, je tijd en je voortgang gaan
naar de server, en de volgende keer ga je verder waar je gebleven was.

![Spellen](https://img.shields.io/badge/spellen-3.237%20stuks-2563eb)
![Python](https://img.shields.io/badge/python-3.11%2B-3776ab)
![Pakketten](https://img.shields.io/badge/pakketten-geen%20nodig-0f9d58)
![Proxmox](https://img.shields.io/badge/proxmox-one--liner-e57000)
![Versie](https://img.shields.io/badge/versie-2.11.0-1b1f2a)
![Licentie](https://img.shields.io/badge/licentie-alle%20rechten%20voorbehouden-c0272d)

## Wat er is

- **Spelen**: **ruim drieduizend spellen**, van Slangen en 2048 tot Mijnenveger, Mastermind,
  Woordzoeker, Schaak en Rekenen. Elk spel werkt op een telefoon, met muis of met het toetsenbord, en
  kan met één knop **op het hele scherm**.
  Waar een spel een bekende regel belooft (schaken, dammen, go, patience, yahtzee, backgammon, ...)
  speelt het die regel ook echt: legale zetten, schaakmat/pat, verplicht kleur bekennen, gedwongen
  zetten, precies één sudoku-oplossing. Alles is in het Nederlands.
- **Tammi op missie**: het eigen zoekspel met de hond van Tom. Je loopt door een bos dat groter is dan
  het scherm, snuffelt naar geursporen (met de shift-toets) en graaft schatten op voordat de tijd om is.
  **500 missies in twintig hoofdstukken**, die je in het menu zelf kiest: per hoofdstuk zie je welke
  missies je al gehaald hebt. **Mayra loopt de hele
  weg met je mee** — ze volgt het spoor dat Tammi loopt — en in de missies waarin ze meedoet wijst ze
  je de schatten aan en krijg je 50 punten en 12 seconden extra tijd.
  Alles is in de 3D-filmpjesstijl van Toms voorbeeldfoto's: de twee personages, het hele bos, de
  schatten en de bosgrond. In het Nederlands.
- **Verzamelingen**: spellen die elkaars variant zijn zitten bij elkaar in één spel. Sudoku heeft
  **vijfenvijftig** maten en tekenwijzen (van 5×5 tot 18×18, met letters, met kleuren, met pijlen,
  killer, samurai, renban), memory honderdzes, galgje achtennegentig thema's, woordzoeker
  honderdzeventien, doolhof achtenveertig, nonogram achtenzeventig. Je kiest eerst een variant uit het
  menu (met een zoekveld) en speelt die; de scores tellen bij het spel als geheel. Zo staan er
  **117 verzamelingen** in het rooster met 2.399 varianten erin; het rooster toont daardoor **891
  spellen** in plaats van 3.237 losse kaarten. De varianten zelf blijven bestaan en blijven bereikbaar
  via hun eigen adres.
- **Een account**: naam en wachtwoord, meer niet. Het eerste account dat je maakt is meteen
  **beheerder** van de site.
- **Zelf spellen maken**: er zit een **spellenmaker** in de repo (`engine/spellenmaker.py`), bewust
  als gereedschap op de commandoregel en niet in de site. Je vult gegevens in en krijgt een compleet
  spel: sjablonen en generatoren, geen model en geen internet. Zie *Spellen maken* hieronder.
- **Bijhouden**: per spel bewaart de Speelhal hoe vaak je speelde, je beste score, je snelste tijd,
  je minste zetten, wanneer je het laatst speelde, en je plek in de ranglijst (top 10 per spel).
  Daar bovenop zijn er zeven prestaties, van je eerste potje tot alle spellen gespeeld.
- **Bijwerken door de beheerder**: één knop in het beheerpaneel haalt de nieuwste versie van GitHub
  en start de server opnieuw. Wie ingelogd was blijft ingelogd. Op de commandoregel kan het ook met
  `deploy/proxmox/update-speelhal.sh`.

## Zo ziet het eruit

De hele site staat in de **3D-filmpjesstijl** van de tekeningen van Tammi op missie: diep bosgroen met
licht dat door het gebladerte valt, warme roomkleur en goud voor de panelen, en knoppen die eruitzien
alsof je ze kunt vastpakken. Elk spel draait in een eigen kader, zodat het overal hetzelfde staat.

Ook **de spellen zelf** staan in die stijl. Elk spel tekende zijn eigen vlakke kleuren (blauw, grijs,
spierwit); een gedeelde stijllaag haalt elke kleur door dezelfde warme, diepe kleurtoon: licht wordt
room, donker wordt warm bruin, blauw wordt petrol, groen wordt bosgroen. Het doek van een spel krijgt
een houten lijst met goudbeslag, borden en tegels krijgen diepte. Zo staat elk spel in dezelfde wereld
als de schil eromheen, zonder dat er ook maar één spel apart aangepast hoefde te worden.

| Spellen rooster | Een spel spelen | Ranglijst |
| --- | --- | --- |
| ![Spellen](docs/speelhal-spellen.png) | ![Spelen](docs/speelhal-spelen.png) | ![Ranglijst](docs/speelhal-ranglijst.png) |

| Mijn voortgang | Beheerder | Op de telefoon |
| --- | --- | --- |
| ![Voortgang](docs/speelhal-voortgang.png) | ![Beheer](docs/speelhal-beheer.png) | ![Telefoon](docs/speelhal-telefoon.png) |

Een verzameling: eerst kiezen, dan spelen.

![Verzameling](docs/speelhal-verzameling.png)

## Spellen maken (gereedschap, niet in de site)

`engine/spellenmaker.py` maakt van ingevulde gegevens een compleet spel: sjablonen en generatoren,
geen model, geen internet, geen AI. Dezelfde invoer geeft altijd hetzelfde spel.

```bash
python3 engine/spellenmaker.py lijst                                  # wat kun je maken
python3 engine/spellenmaker.py maak --soort vragen --naam Dierenquiz --bestand dieren.txt
python3 engine/spellenmaker.py maak --soort sommen --naam "Tafels van 7" --bewerking keer --hoogste 10 --aantal 20
python3 engine/spellenmaker.py plan plan.json --droog                  # eerst kijken, dan maken
```

Per spel komt er `games/<id>/spel.json` + `spel.js`, plus `maak.json` met de ingevulde gegevens zodat
het spel later aan te passen is. Met `--droog` wordt er niets geschreven, met `--kracht` mag een
bestaand spel overschreven worden (anders weigert de maker). Elk gemaakt spel wordt narekend: de
spel.json moet kloppen, de spel.js moet door `node --check` komen en het spel mag geen opslag,
netwerk of popups gebruiken.

| Sjabloon | Wat je invult |
| --- | --- |
| `vragen` | per regel: `vraag \| goed antwoord \| fout \| fout` |
| `memory` | per regel: `teken \| naam` |
| `raden` | per regel: `woord \| hint` |
| `sommen` | `--bewerking` (plus/min/keer/deel), `--hoogste`, `--aantal` |

Een **planbestand** is een lijst spellen in JSON; de regels mogen erin staan of in losse
tekstbestanden ernaast (`"bestand": "dieren.txt"`):

```json
[
  {"soort": "vragen", "naam": "Dierenquiz", "icoon": "🐶", "bestand": "dieren.txt"},
  {"soort": "sommen", "naam": "Tafels van 7", "bewerking": "keer", "hoogste": 10, "aantal": 20},
  {"soort": "raden", "naam": "Beroepen raden", "woorden": "BAKKER | maakt brood\nLERAAR | staat voor de klas"}
]
```

Zo ziet een gemaakt spel eruit (de maker gebruikt de klassen met `eigen-` uit `web/spel.css`, dus ze
staan meteen in dezelfde stijl als de rest van de site):

![Een gemaakt spel](docs/speelhal-gemaakt-spel.png)

Zes spellen in dezelfde stijl:

![Spellen in stijl](docs/speelhal-spellen-stijl.png)

Een korte ronde door de site (rooster, een potje, de ranglijst, de voortgang, het beheer):
**[docs/speelhal.mp4](docs/speelhal.mp4)**

Van elk spel staat er ook een schermafbeelding in `docs/spelen/`.

## Installeren op Proxmox

Draai dit als root op je Proxmox-host. Het script haalt de kit op, maakt een LXC, zet Python en git
erin, zet de dienst op en start hem.

```bash
bash -c "$(curl -fsSL https://raw.githubusercontent.com/Theberas04/speelhal/main/deploy/proxmox/install.sh)"
```

- Eerst kijken wat er zou gebeuren: zet `DROOG=1` ervoor.
- Alleen de kit ophalen en niets aanmaken: `FETCH_ONLY=1`.
- Andere naam, poort of grootte: `CT_HOSTNAME=spelhal2 SPEELHAL_POORT=8080 CORES=2 GEHEUGEN=1024 SCHIJF=8`.

Daarna:

```bash
pct exec <id> -- bash /opt/speelhal/deploy/proxmox/check-speelhal.sh     # controle
pct exec <id> -- bash /opt/speelhal/deploy/proxmox/update-speelhal.sh    # bijwerken
pct exec <id> -- journalctl -u speelhal -f                               # logboek
```

Op de site zelf: ga naar `http://<ip>:8080`, maak een account en je bent beheerder.

## Hoe het werkt

De server is één bestand Python met alleen de standaardbibliotheek erin: geen pakketten, geen
bouwwerf, niets dat kan verouderen. De gegevens staan in SQLite (`/var/lib/speelhal/speelhal.db`).
Wachtwoorden worden met scrypt (n=2¹⁴) gehasht en de sessie is een httpOnly-koekje van 120 dagen.
Een schrijfactie vraagt om het kopje `X-Speelhal: 1`; een andere site kan dat niet meesturen, dus
meepraten van buitenaf kan niet.

Elk spel draait in een eigen iframe met een eigen map. Het spel praat met de Speelhal met drie
dingen: `Speelhal.bezig(score)` voor een tussenstand, `Speelhal.klaar({...})` als het potje af is, en
`window.spelOpnieuw` voor het knopje Opnieuw. De titel, de uitleg, de score, de klok en de opmaak
komen van de schil eromheen, dus elk spel ziet er hetzelfde uit zonder dat een spel daar iets voor
hoeft te doen.

### Zelf een spel toevoegen

Maak `games/mijnspel/` met twee bestanden:

```json
// games/mijnspel/spel.json
{ "id": "mijnspel", "naam": "Mijn spel", "soort": "puzzel", "icoon": "🧩",
  "uitleg": "Eén regel uitleg in het Nederlands.", "besturing": ["muis"], "scoreSoort": "punten" }
```

```js
// games/mijnspel/spel.js
(function () {
  function nieuw() { Speelhal.bezig(0); /* ... je spel ... */ }
  window.spelOpnieuw = nieuw;   // verplicht: het knopje Opnieuw
  nieuw();
})();
```

Meer is het niet. `soort` is een van arcade, puzzel, woord, bord, kaart, denken, getal en
`scoreSoort` is punten, tijd, zetten of gewonnen — daaruit volgt wat "beste" betekent en hoe de
ranglijst sorteert. De server vindt het spel vanzelf en tekent de pagina.

## Toetsen

```bash
python3 tests/test_server.py                 # 21 toetsen op de server (accounts, bijhouden, beheer, rechten)
python3 scripts/controle-spellen.py          # opent en bespeelt elk spel in een echte browser
node --check web/*.js games/*/spel.js        # de spellen zijn geldige JavaScript-bestanden
```

De controleronde langs de spellen kijkt of elke pagina laadt, of het knopje Opnieuw bestaat, en of
er tijdens het spelen een JavaScript-fout optreedt. Laatst: **3.000 van 3.000 spellen zonder
fouten** (de volledige uitslag staat in [docs/controle-eind.txt](docs/controle-eind.txt)).

## De drieduizend

De bedoeling was **drieduizend spellen**. Dat is gehaald: **18 + 350 + 500 + 2.132 = 3.000**, elk
met een eigen map met `spel.json` en `spel.js`, en elk stuk voor stuk in een echte browser
gecontroleerd. De werkvoorraad staat in vier lijsten, elk met een eigen pdf-boek met getekende
impressies per spel:

- **[docs/spellen-lijst.md](docs/spellen-lijst.md)** -- de eerste honderd (1-100)
- **[docs/spellen-lijst-350.md](docs/spellen-lijst-350.md)** -- de tweede reeks (101-450), ook als
  [spreadsheet](docs/spellen-450.csv)
- **[docs/spellen-lijst-500.md](docs/spellen-lijst-500.md)** -- de derde reeks (451-950) met
  **[docs/speelhal-500-spellen.pdf](docs/speelhal-500-spellen.pdf)**, ook als
  [spreadsheet](docs/spellen-950.csv)
- **[docs/spellen-lijst-3000.md](docs/spellen-lijst-3000.md)** -- de vierde reeks (951-3082) met
  **[docs/speelhal-3000-spellen.pdf](docs/speelhal-3000-spellen.pdf)**, ook als
  [spreadsheet](docs/spellen-3082.csv)

De spellen die een specifieke regel beloven, zijn in een aparte ronde herschreven zodat naam en regel
kloppen. Waar een naam te veel beloofde voor wat betrouwbaar te bouwen is, kreeg het spel een
**eerlijker naam** ("Backgammon-variant met blokkades" in plaats van een half tric-trac). De
regelspellen staan per groep beschreven in **[docs/regels/](docs/regels/)**.

Daar bovenop staan er **97 spellen naar het voorbeeld van bekende browserspellen** (een katapultspel,
een klimspel, fruit snijden, water sorteren, een laserdoolhof, een bekerspel, ...): herkenbare spelen
die op internet veel voorkomen, maar hier **opnieuw als eigen code** gebouwd zijn, in het Nederlands,
zonder code van derden over te nemen. Zie **[docs/bronnen.md](docs/bronnen.md)** voor de bronnen en de
werkwijze.

## Bestanden

| Bestand | Wat het doet |
| --- | --- |
| `engine/server.py` | de hele server: accounts, sessies, scores, ranglijsten, beheer, bijwerken |
| `web/index.html`, `web/portal.css`, `web/portal.js` | de site zelf: rooster, speler, voortgang, beheerpaneel |
| `web/spel.js` | het contract tussen de Speelhal en een spel |
| `web/schil.js`, `web/spel.css` | de schil om elk spel: titel, score, klok, opnieuw, opmaak |
| `games/<id>/spel.json`, `games/<id>/spel.js` | één spel: metagegevens en de logica |
| `tests/test_server.py` | de toetsen op de server |
| `scripts/controle-spellen.py` | opent en bespeelt elk spel in een echte browser |
| `scripts/shoot.py` | maakt de beelden en de video in `docs/` |
| `deploy/proxmox/` | de installatiekit: installeren, inrichten, controleren, bijwerken |

## Ontwerpkeuzes

- **Geen externe pakketten.** Alleen Python 3 en de standaardbibliotheek. Een site die je jaren laat
  staan mag niet stukgaan omdat een pakket verdwijnt.
- **Een eigen iframe per spel.** Zo kan een spel niets kapotmaken aan de site en kan de site niets
  kapotmaken aan een spel; de opmaak van de schil is voor alle spellen hetzelfde.
- **De server tekent de spelpagina.** Daardoor hoeft een nieuw spel geen HTML te bevatten en ziet
  elk spel er automatisch hetzelfde uit.
- **Bijwerken in dezelfde map.** De beheerder haalt de nieuwste stand op en de server start opnieuw
  met `execv`; sessies staan in de database en blijven dus werken. Geen tweede dienst, geen
  uitrolstraat.
- **`X-Speelhal` als eis bij schrijfacties.** Simpeler dan een CSRF-token en net zo effectief voor
  een site zonder derde partijen.

## Licentie

Alle rechten voorbehouden. Dit is eigen werk; er zit geen code van derden in en er is geen
opensource-licentie op gezet. De spellen zijn zelf geschreven (geen overgenomen spelmotoren), met
de klassieke spellen als functionele inspiratie.
