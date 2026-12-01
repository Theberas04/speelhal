# Het spelcontract

Elk spel in de Speelhal is één map `games/<id>/` met precies twee bestanden. Meer is het niet: de
server tekent de pagina eromheen (titel, uitleg, score, klok, knopje Opnieuw en de opmaak).

## `spel.json`

```json
{
  "id": "sudoku-8x8",
  "naam": "Sudoku 8×8",
  "soort": "puzzel",
  "icoon": "\ud83e\uddc9",
  "uitleg": "Acht bij acht met blokken van 2×4.",
  "besturing": ["muis", "toetsenbord"],
  "scoreSoort": "tijd"
}
```

- `id` is precies de mapnaam (kleine letters, cijfers, streepjes).
- `soort` is een van: `arcade`, `puzzel`, `woord`, `bord`, `kaart`, `denken`, `getal`.
- `scoreSoort` is een van: `punten` (hoogste wint), `tijd` (snelste wint), `zetten` (minste wint),
  `gewonnen` (elke winst telt). De server bepaalt daarmee wat "record" betekent en hoe de ranglijst
  sorteert.
- `icoon` is één emoji. Die mag in HTML; **niet** in een canvas (daar valt hij weg).
- `besturing` is een lijstje met woorden zoals `muis`, `toetsenbord`, `pijltjes`, `vegen`.

## `spel.js`

```js
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");   // hierin bouw je je spel

  function nieuw() {
    // beginstand klaarzetten
    Speelhal.bezig(0);                          // tussenstand naar het scorevak
    teken();
  }

  function teken() { /* je bord opnieuw opbouwen */ }

  function klaar(gewonnen) {
    // het potje is af
    Speelhal.klaar({ score: 120, tijdMs: 45000, zetten: 18, gewonnen: gewonnen, detail: "kort verhaal" });
  }

  window.spelOpnieuw = nieuw;                   // verplicht: hier hangt de knop Opnieuw aan
  nieuw();
})();
```

**Verplicht**

- `window.spelOpnieuw` bestaat en zet het spel terug naar de beginstand.
- Bij het einde van een potje: `Speelhal.klaar({...})`. Bij een tussenstand: `Speelhal.bezig(score)`.
- Alles wat je tekent komt in `#vlak`. Gebruik de klassen `knopje` en `klein` voor knoppen en
  `grid` voor een rooster; `spel.css` zet die netjes neer.
- Alles in het Nederlands: naam, uitleg, teksten op het scherm, commentaar.

**Verboden**

- Geen `localStorage` of `sessionStorage`: de Speelhal bewaart alles via de server.
- Geen netwerk (`fetch`, `XMLHttpRequest`, externe plaatjes of lettertypen): elk spel werkt offline.
- Geen emoji in een canvas (`fillText`); teken vormen met paden (`arc`, `rect`, `ellipse`).
- Geen `alert`, `confirm` of `prompt`.
- Geen oneindige lussen of volledige zoekbomen zonder stappenbudget: een spel dat blijft hangen is
  erger dan een spel dat het niet heeft.
- Niets buiten `#vlak` veranderen (de kop, de HUD en de opmaak zijn van de schil).
- Toetsen: de schil doet `preventDefault` op de pijltjes en de spatie, dus je kunt gewoon naar
  `keydown` luisteren.

## Controle

```bash
node --check games/<id>/spel.js                 # geldig JavaScript
python3 scripts/controle-spellen.py             # elk spel in een echte browser openen en bespelen
python3 tests/test_server.py                    # de server, inclusief de telling van de spellen
```
