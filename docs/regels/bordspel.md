# Bordspelen: wat er hersteld is

De 27 spellen uit de groep `bordspel` (docs/regels/werk.json) volgden hun eigen naam niet: het
waren bijna allemaal dobbelsteen-races. Ze zijn herschreven naar hun echte regels.

## Wat volgt nu de echte regels

- **Stratego** (`stratego`, `stratego-in-het-klein`, `bordspel-stratego-lite`): echte stukwaarden en
  rangorde (maarschalk slaat generaal, spion slaat de maarschalk, gelijk spel sneuvelt beiden),
  bommen die alleen de mineur ruimt, de vlag als doel, en een verkenner die meerdere vakken recht
  mag lopen. Het bord heeft water/laken; op kleinere borden een kleiner leger met dezelfde regels.
- **Monopoly** (`monopoly-met-straten`, `bordspel-monopoly-lite`): echte straten met huur per
  eigendom, huizen en hotels, kans- en fondskaarten, stations en nutsbedrijven, de gevangenis en
  faillissement. `monopoly-met-straten` gebruikt het volledige bord van 40 vakken.
- **Cluedo** (`cluedo-logica`, `bordspel-cluedo-lite`, `cluedo-met-drie-verdachten`): verdachten,
  wapens en kamers, drie kaarten in de envelop en logisch uitsluiten doordat de tegenstander één
  kaart laat zien. Wie niets kan tonen, weet dat alle drie in de envelop zitten.
- **Zeeslag** (`zeeslag-met-radar`, `-mijnen`, `-kanonnen`, `-dobbelstenen`): schepen van
  verschillende lengte (4-3-3-2), raken en verzinken, en schepen die elkaar niet raken (ook niet
  schuin). De varianten voegen radar, mijnen, een kogelbudget of een worp-per-beurt toe.
  `zeeslag-met-hints` is de logicapuzzel: plaats de vloot zodat de rij- en kolomtellingen kloppen,
  zonder dat schepen elkaar raken.
- **Mens erger je niet / ludo** (`mens-erger-je-niet`, `bordspel-mens-erger-je-niet`,
  `mens-erger-je-niet-met-drie`, `ludo`): gooi een 6 om te starten, sla pionnen van de tegenstander
  terug naar huis, veilige vakken, en je moet precies thuis komen.
- **Ganzenbord** (`ganzenbord`, `bordspel-ganzenbord`, `bordspel-ganzenbord-met-opdrachten`,
  `ganzenbord-met-tegenslagen`, `ganzenbord-met-rekensommen`): het echte bord met 63 vakken --
  ganzenvakken laten je nog eens gooien, de brug brengt je naar 12, de put (31) en de gevangenis
  (52) houden je vast, het doolhof stuurt je naar 39, de dood naar 1, en te hoog gooien stuitert
  terug.
- **Slangen en ladders** (`slangen-en-ladders`): de echte overgangen (ladders 1→38, 28→84, 80→100,
  enz.; slangen 16→6, 98→78, enz.) en precies op 100 komen.
- **Levensweg** (`levensweg`, `bordspel-levensweg`): een eigen bord met de eigen draaischijf (1 tot
  10, geen dobbelsteen), de keuze tussen studie en werk, betaaldagen, trouwen, kinderen en een huis,
  en het levenssaldo als eindscore.
- **Triviant** (`triviant-lite`): zes categorieën, per categorie een vraag goed voor een schijfje,
  en met alle zes schijfjes nog één slotvraag.
- **Pim-pam-pet** (`pim-pam-pet`): een letter en categorieën; een eigen woord is 10 punten, hetzelfde
  woord als de tegenspeler 5, en leeg of fout 0.

## Namen die te veel beloofden

- `bordspel-monopoly-lite` heet nu **"Vastgoedspel (kort)"**: het houdt de echte regels maar op een
  kortere baan van 20 vakken, dus niet de volledige Monopoly-omvang.
- `zeeslag-met-dobbelstenen` en `zeeslag-met-kanonnen` kregen `soort: bord` in plaats van `kaart` /
  `arcade`, want het zijn nu echte zeeslagpartijen.

De mapnamen (`id`) blijven gelijk; alleen `naam`, `uitleg` en in twee gevallen `soort` zijn aangepast.

## Controle

- `node --check` op alle 27 `spel.js`-bestanden: geen fouten.
- `python3 scripts/controle-spellen.py 8232 --alleen <27 ids> --geen-beelden`: **27 van 27 zonder
  fouten**.
- Per spel een test in `/tmp/bordspel/` die het spelverloop en de puntentelling controleert (27
  tests, alle geslaagd).
