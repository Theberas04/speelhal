# Nieuwe spellen naar voorbeeld van bekende browserspellen

De spellen in `docs/bouw/github-spellen.json` (98 stuks, verdeeld over
`deel-github-1.json` en `deel-github-2.json`) zijn **herkenbare browserspellen**
die op veel plekken op GitHub als open source staan. Voor de Speelhal zijn ze
**opnieuw gebouwd als eigen code** in het eigen spelcontract (`spel.json` +
`spel.js`), volledig in het Nederlands.

## Wat wel en niet is overgenomen

- **Wel**: het spelidee en de spelregel. Ideeën en spelregels zijn niet
  auteursrechtelijk beschermd.
- **Niet**: de code, de bestandsindeling, de schermteksten of de vormgeving van
  de voorbeelden. Die is zelf opnieuw geschreven, in het Nederlands.
- Er is dus **geen code van derden** in deze map opgenomen, en er rust geen
  licentie van een ander op deze spellen.

## Waar de ideeën vandaan komen

De selectie is gemaakt na een rondgang langs open-source spellenverzamelingen op
GitHub. De bekendste bronnen die als inspiratie zijn bekeken (en waarvan de
spellen hier dus functioneel op lijken):

- **kunjgit/GameZone** (Apache-2.0) -- een verzameling van honderden
  browserspellen.
- **he-is-talha/html-css-javascript-games** (MIT) -- vijftig bekende spellen.
- **prateek121/90s-games** (MIT) -- ruim honderd zelfstandige canvas-spellen.
- **abagames/crisp-game-lib** en de bijbehorende spellenseries (MIT) -- kleine
  arcadespellen.
- **shendds/100htmlgameshub** (MIT), **wangzifan396-wzf/mini-browser-games**
  (MIT) en de lijsten **proyecto26/awesome-jsgames** (CC0) en
  **leereilly/games**.

De namen van de Speelhal-spellen zijn **eigen, Nederlandse beschrijvingen** --
geen merknamen van de originelen.

## Eerlijkheid van de namen

Net als bij de rest van de Speelhal geldt: belooft een naam een bekende regel,
dan speelt het spel die regel ook echt. Klopt een naam niet met wat er te bouwen
viel, dan krijgt het spel een eerlijker naam.

## Beelden van Tammi op missie

De beelden in `games/tammi-op-missie/beelden/` zijn gemaakt met een beeldmodel
(Google Gemini 3.1 Flash Image via OpenRouter), in de stijl van de twee
voorbeeldrenders die Tom Werdens aanleverde. Per beeld is het onderwerp met een
beschrijving en het voorbeeld als stijlreferentie aangeleverd. De roze
achtergrond is er daarna met `scripts/maak-tammi-beelden.py` uitgehaald: roze
wordt herkend aan meer blauw dan groen, waarna het vanaf de rand wordt
weggelopen zodat kleding en vacht blijven staan. De beelden horen bij dit spel
en zijn niet uit een bestaande bron overgenomen.
