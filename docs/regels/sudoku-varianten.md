# Sudoku-varianten: eigen regel echt afgedwongen

De 14 spellen in de groep `sudoku-variant` (zie `werk.json`) dwingen nu elk hun eigen extra
regel echt af in het rooster, niet als losse tekst. Elk spel deelt één motor in `spel.js`
(oplossing maken, markeringen afleiden, oplossingen tellen met stappenbudget, rooster keuren).

## Wat elke variant afdwingt
- **Killer** (6×6, 9×9, 12×12): verbonden somvakjes (cages) met een som; de cijfers in een cage
  zijn samen de som en elk cijfer komt er precies één keer in voor. Cages worden uit de oplossing
  afgeleid zodat ze altijd kloppen.
- **Thermo** (9×9): langs elke thermometer lopen de cijfers op van bolletje naar punt.
- **Renban** (9×9): elk gekleurd spoor bevat een reeks opeenvolgende cijfers, elk één keer
  (max − min = lengte − 1).
- **Arrow** (9×9): de cijfers op de pijl tellen op tot het cijfer in de pijlpunt (de cirkel).
- **Little killer** (9×9): de som van elke gemarkeerde diagonaal staat buiten het bord.
- **Kropki** (9×9): witte stip = verschil 1, zwarte stip = het dubbele. Bij *kropki met breuken*
  ligt de nadruk op de zwarte (verdubbelings-/deel)stippen.

## Uniciteit
De generator begint met de volledige oplossing en haalt vakjes weg zolang de opgave **precies één
oplossing** houdt. Elke keer dat een vakje weg mag, bewijst de oplosser (met stappenbudget) dat er
exact één oplossing is; anders blijft het vakje staan. Zo is elke gegenereerde opgave per
constructie uniek oplosbaar. Een tweede, andere geldige sudoku wordt door de keuring afgewezen met
een Nederlandse melding die de overtreden variantregel noemt.

## Controle
```bash
node --check games/<id>/spel.js
python3 scripts/controle-spellen.py --alleen <ids> --geen-beelden
```
