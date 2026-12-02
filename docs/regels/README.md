# Regelspecificaties: spellen die hun eigen regels moeten volgen

Deze map hoort bij de opdracht "bouw alles volgens de eigen regels". Spellen waarvan de naam een
bepaalde regel belooft, moeten die regel ook echt afdwingen -- niet als thematekst erbij.

De werkvoorraad per groep staat in `werk.json` (groep -> lijst van `games/<id>`). Per groep geldt
de specificatie hieronder. Algemeen: alles volgens `CONTRACT.md`, in het Nederlands, geen verboden
middelen, en spel.js blijft een IIFE in 'use strict' die in `#vlak` tekent, `Speelhal.bezig` /
`Speelhal.klaar` meldt en `window.spelOpnieuw` zet.

## 1. Schaken en schaakpuzzels
- Volledige legale zetten: loper, toren, paard, dame, koning, pion (met dubbele stap, en passant,
  promotie; de speler kiest het stuk waar hij naar promoveert).
- Rokade (kort en lang) alleen als koning en toren nog niet bewogen hebben, de koning niet in schaak
  staat, er niet door schaak heen loopt en het tussenliggende veld leeg is.
- **Schaak, schaakmat en pat.** De partij eindigt door schaakmat of pat, nooit door "de koning
  slaan". Een koning mag niet in schaak staan of blijven staan.
- Driemaal dezelfde stelling en de vijftigzettenregel mogen tot remise leiden; minimaal moet
  schaakmat correct herkend worden.
- De computertegenstander kiest een legale zet (materiaal + paar zetten vooruit is genoeg).
- Schaakpuzzels: de opgave moet aantoonbaar oplosbaar zijn met een **gedwongen** mat in het
  beloofde aantal zetten (mat-in-1, mat-in-2, mat-in-3), met legale zetten van beide kanten, en de
  oplossing moet meetbaar gecontroleerd kunnen worden.
- Schaken-960: beginopstelling volgens de Fischer-regels (loper ongelijk van kleur, koning tussen de
  torens, torens aan weerszijden van de koning), met gewone rokade.

## 2. Sudoku-varianten
Elke variant dwingt zijn eigen extra regel af (niet alleen rijen, kolommen en blokken):
- **Killer sudoku**: somvakjes (cages) met een som en de regel dat een cijfer binnen een cage uniek is.
- **Renban**: binnen een gekleurd spoor staan opeenvolgende cijfers, elk precies één keer.
- **Arrow**: de cijfers op de pijl tellen op tot het cijfer in de pijlpunt.
- **Little killer**: de som van de cijfers langs de gemarkeerde diagonaal staat buiten het rooster.
- **Thermo**: langs een thermometer lopen de cijfers op.
- **Kropki**: stippen betekenen "verschil 1" (wit) of "de helft" (zwart), kruisjes betekenen "som 10"
  of "niet opeenvolgend".
- Elke opgave moet **precies één oplossing** hebben en door terugzoeken met stappenbudget op te
  lossen zijn; de generator hoort dat zelf te controleren (`--check`-achtig).

## 3. Patience / solitaire
Elke variant volgt zijn eigen echte regels -- niet één Klondike-motor met een andere naam:
- **Klondike**: één of drie kaarten omdraaien, stapels op kleur en aflopend, azen naar de
  fundering; variant "met één kaart" en "met drie kaarten" verschillen echt.
- **Freecell**: vier vrije vakjes, kolommen bouwen op kleur, alle kaarten moeten naar de fundering.
- **Spider**: op afstand bouwen (zelfde kleur), 8 stapels, oplopend naar koning; geen fundering per
  kleur maar per reeks.
- **Yukon**: kolommen zonder lege-vakjesregel; elke kaart en alles erboven mag vrij verplaatst worden.
- **Canfield, Beecher, Bristol, King Albert, Napoleon, spinnenweb, piramide, aces-up, duizendpoot,
  fortuin, oorlogspatience**: elk de eigen opstelling, eigen verplaatsregels en eigen winstvoowaarde.
- Elke variant moet **aantoonbaar uit te spelen** zijn (winbaar) en de kaarten moeten geschud worden
  met een eerlijke schudroutine.

## 4. Backgammon en tric-trac
- Slaan op de lat: een bloksteen (dam) die alleen staat wordt geslagen en moet eerst terugkomen.
- Gedwongen zetten: als er maar één zet mogelijk is, moet die gespeeld worden; dubbel gooien is
  vier keer zetten.
- Uitgooien mag pas als alle stenen in het thuisvak staan; mars en mars gagné tellen dubbel of drievoudig.
- Verdubbelaar: aanbieden, aannemen of passen, met een echte kubuswaarde in de score.

## 5. Abstracte strategie
- **Go**: zetten, groepen, vrijheden, slaan, **ko-regel** (verboden direct terug te slaan), zelfmoord
  verboden, passen en gebiedsscore met Japanse of Chinese regels -- duidelijk vermeld welke.
- **Hive**: elk stuk heeft zijn eigen verplaatsregel (mier, sprinkhaan, kever, spin, koningin);
  de korf mag nooit losraken, koningin binnen vier zetten geplaatst, winst door koningin omsingelen.
- **Quoridor**: muren blokkeren het pad, en een muur mag nooit iemands laatste route afsnijden.
- **Blokus**: stukken moeten een hoek raken, niet langs de zijkant, tenzij de eerste zet.
- **Carcassonne**: tegelranden moeten kloppen (weg aan weg, stad aan stad); kloosters, boerderijen en
  puntentelling per afgebouwd gebied.
- **Chinese dammen / halma / molenspel / mancala / awele / abalone / hex / twixt / quarto / tantrix**:
  eigen zetregels, eigen winstvoowaarde, en geen "zeshoekige renbaan" in plaats van het echte bord.

## 6. Kaartspelen
- **Klaverjassen**: troefkeuze, roem (stukken), naast = verplicht kleur bekennen, driekaart, en de
  puntentelling per slag.
- **Hartenjagen/schoppenjagen/ruitenjagen**: verplicht kleur bekennen, strafpunten per kaart,
  "schieten van de maan" waar dat hoort.
- **Bridge/whist/boerenbridge**: bieden (waar van toepassing), kleur bekennen, slagen tellen.
- **Rummy/canasta/duizendpoot/jokeren**: series en rijen leggen, joker mag wild zijn, aanleggen bij
  bestaande tafels, uitgaan met de laatste kaart.
- **Mahjong solitaire**: alleen vrije stenen (links of rechts vrij, niet onder een andere steen),
  seizoenen en bloemen als aparte combinatie; winst als alles weg is.
- **Poker (Texas/Five card draw), blackjack, baccarat**: echte kaartwaarden, splitsen en verdubbelen
  waar belooft, inzet en uitbetaling volgens de regels.
- **Zevenen/honderdzevenen/oorlog/pesten**: eigen spelverloop, geen omgedoopte variant.

## 7. Dobbelspelen
- **Yahtzee/generala/yacht**: drie worpen, vasthouden per dobbelsteen, dertien vakjes met de echte
  combinaties, bonus voor het bovenste blok, en de juiste puntentelling.
- **Farkle**: dobbelstenen opzij leggen, minimaal 500 punten om te mogen stoppen, straf bij niets scoren.
- **Dobbelpoker/honderdduizend/mexico/chicane/knobbelen**: eigen worpregels en eigen scoreverloop.

## 8. Bordspelen
- **Stratego**: eigen stukwaarden en rangorde (maarschalk slaat generaal, spion slaat maarschalk),
  verkenner mag lang lopen, bommen en de vlag.
- **Monopoly**: straten, huur per eigendom, huizen, kanskaarten, gevangenis, faillissement; of, als je
  het kleiner houdt, noem het dan geen Monopoly maar een eigen naam.
- **Cluedo**: verdachten, wapens, kamers, drie kaarten in de envelop, en logisch uitsluiten door
  vragen te stellen.
- **Zeeslag**: schepen van verschillende lengte, raken/verzinken, geen aangrenzende schepen tenzij
  dat vermeld staat.
- **Mens erger je niet / ludo / ganzenbord / slangen en ladders**: eigen bord, eigen worpregels,
  slaan en thuis komen waar dat hoort.

## Aanpak
Per groep gaat er één bouwer aan de slag die (a) de bestaande spellen leest, (b) meet welke de eigen
regels niet afdwingen, (c) ze herschrijft of vervangt, en (d) bewijst dat het spel werkt met de
controle (`scripts/controle-spellen.py`) plus een extra test op de regel zelf (bijvoorbeeld: is de
mat-in-2 oplosbaar, heeft de sudoku precies één oplossing, kan de patience uitgespeeld worden).

Een spel waarvan de naam te veel belooft voor de inspanning, krijgt een **eerlijker naam** in plaats
van een halfgemaakte regel (bijvoorbeeld "Snelpatience" in plaats van "Spider").
