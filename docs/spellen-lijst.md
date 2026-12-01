# Honderd spellen voor de Speelhal

Deze honderd spellen kunnen bij de achttien die er al staan. Elk spel is twee bestanden
(`spel.json` en `spel.js`) en de server tekent de pagina eromheen, dus de lijst is een
werkvoorraad en geen plan van maanden: per tranche van tien gaan ze er zo in.

**Soort** bepaalt het filter in de site: arcade, puzzel, woord, bord, kaart, denken, getal.
**Meetlint** bepaalt wat "beste" betekent: punten (hoogste wint), tijd (snelste wint),
zetten (minste wint) of gewonnen (elke winst telt).

## Puzzel en logica (25)

| # | Spel | Soort | Meetlint | Wat het is |
| --- | --- | --- | --- | --- |
| 1 | Sudoku 4×4 | puzzel | tijd | Klein sudoku voor even tussendoor, met notities en hints. |
| 2 | Sudoku 6×6 | puzzel | tijd | Zes bij zes met blokken van 2×3. |
| 3 | Sudoku 9×9 | puzzel | tijd | De klassieke sudoku, drie moeilijkheden. |
| 4 | Sudoku 12×12 | puzzel | tijd | Met letters naast de cijfers, zoals een echte sudoku van die maat. |
| 5 | Sudoku 16×16 | puzzel | tijd | De grootste maat, met A tot en met G. |
| 6 | Sudoku met diagonalen | puzzel | tijd | De twee lange diagonalen tellen ook mee. |
| 7 | Ongelijke sudoku | puzzel | tijd | Blokken als slierten in plaats van vierkanten (jigsaw). |
| 8 | Killer sudoku | puzzel | tijd | Geen aanwijzingen, maar hokjes met een som. |
| 9 | Nonogram | puzzel | tijd | Getallen aan de rand verraden welk vakje je kleurt; zo teken je een plaatje. |
| 10 | Kakuro | puzzel | tijd | Kruiswoord met getallen die per rij en kolom moeten kloppen. |
| 11 | Futoshiki | puzzel | tijd | Sudoku-achtig met groter-dan-en-kleiner-dan tekens. |
| 12 | Wolkenkrabber | puzzel | tijd | Je ziet alleen hoeveel torens je vanaf de zijkant ziet. |
| 13 | Takuzu | puzzel | tijd | Vul nullen en enen: nooit drie dezelfde op een rij. |
| 14 | Hitori | puzzel | tijd | Streep getallen weg zodat er nergens een dubbele overblijft. |
| 15 | Slitherlink | puzzel | tijd | Trek één gesloten lus die langs de getallen klopt. |
| 16 | Masyu | puzzel | tijd | Trek een lus door rondjes en vierkantjes met eigen regels. |
| 17 | Akari | puzzel | tijd | Zet lampen zodat elk vakje licht krijgt, zonder dat ze elkaar zien. |
| 18 | Tentenkampen | puzzel | tijd | Zet bij elke boom een tent, geen twee naast elkaar. |
| 19 | Zeeslag-logica | puzzel | tijd | Vind de vloot met alleen de getallen aan de rand. |
| 20 | Magisch vierkant | puzzel | zetten | Elke rij, kolom en diagonaal moet even veel zijn. |
| 21 | Zevensprong | puzzel | zetten | Getallenpuzzel waarin je met vaste stappen alles moet raken. |
| 22 | Woordladder | woord | zetten | Verander één letter per stap tot je bij het doelwoord bent. |
| 23 | Zweedse puzzel | puzzel | tijd | Kruiswoord met een eigen woordenlijst. |
| 24 | Cryptogram | puzzel | tijd | Elke letter is vervangen door een cijfer. |
| 25 | Binaire boom | denken | zetten | Zet de getallen zó dat elk knooppunt groter is dan zijn kinderen. |

## Kaart en bord (20)

| # | Spel | Soort | Meetlint | Wat het is |
| --- | --- | --- | --- | --- |
| 26 | Patience (Klondike) | kaart | tijd | De klassieke patience: bouw de vier reeksen op. |
| 27 | Spider patience | kaart | tijd | Twee dekken, tien stapels, lastiger dan Klondike. |
| 28 | FreeCell | kaart | tijd | Alles ligt open; winnen zit in de volgorde. |
| 29 | Piramide-patience | kaart | tijd | Tel paren bij elkaar op tot dertien. |
| 30 | Golf-patience | kaart | tijd | Steeds één kaart hoger of lager dan de vorige. |
| 31 | Yukon-patience | kaart | tijd | Schuiven zonder tussenstapels. |
| 32 | Veertig rovers | kaart | tijd | Twee dekken, streng: alleen de bovenste kaart mag weg. |
| 33 | Schorpioen-patience | kaart | tijd | Bijna altijd te winnen, als je goed oplet. |
| 34 | Pesten | kaart | gewonnen | Tegen drie computers, met pestkaarten en 'nemen'. |
| 35 | Hartenjagen | kaart | punten | Vermijd de harten en de schoppenvrouw. |
| 36 | Klaverjassen | kaart | gewonnen | Vereenvoudigd, tegen de computer, één tegenstander. |
| 37 | Zwarte Pieten | kaart | gewonnen | Wie houdt de zwarte piet over? |
| 38 | Geheugen met speelkaarten | kaart | zetten | Zoek de paren in een kaartspel. |
| 39 | Dammen | bord | gewonnen | Tegen de computer, met slaan verplicht. |
| 40 | Schaken | bord | gewonnen | Tegen een eenvoudige tegenstander, met zettenlijst. |
| 41 | Reversi (Othello) | bord | gewonnen | Sluit de schijven van de ander in en ze kleuren om. |
| 42 | Halma | bord | zetten | Spring naar de overkant met zo min mogelijk zetten. |
| 43 | Molenspel | bord | gewonnen | Drie op een rij én schijven van de ander afpakken. |
| 44 | Vijf op een rij | bord | gewonnen | Gomoku: vijf op een rij op een groot bord. |
| 45 | Nim | denken | gewonnen | Pak stokjes; wie de laatste pakt, verliest. |

## Woord en taal (15)

| # | Spel | Soort | Meetlint | Wat het is |
| --- | --- | --- | --- | --- |
| 46 | Lingo | woord | punten | Raad het vijfletterwoord met letters die je cadeau krijgt. |
| 47 | Woord van vijf (Wordle-variant) | woord | zetten | Zes beurten, met Nederlandse woorden. |
| 48 | Boggle | woord | punten | Drie minuten: zoek zoveel mogelijk woorden in het letterrooster. |
| 49 | Woordketting | woord | punten | Elk woord begint met de laatste letter van het vorige. |
| 50 | Scrabble-lite | woord | punten | Tegen de computer leggen en tellen. |
| 51 | Synoniemenquiz | woord | punten | Kies het juiste synoniem. |
| 52 | Spreekwoorden raden | woord | punten | Wat betekent het spreekwoord, of hoe maak je het af? |
| 53 | Dictee | woord | punten | Hoor of lees het woord en schrijf het goed. |
| 54 | Letterhussel | woord | tijd | Hussel de letters terug naar het woord. |
| 55 | Raadsel van de dag | denken | punten | Elke dag één cryptisch raadsel. |
| 56 | Tegenstellingen | woord | punten | Snel het tegenovergestelde woord kiezen. |
| 57 | Woordbouw | woord | punten | Maak zoveel mogelijk woorden uit één lange reeks letters. |
| 58 | Meervoud en verkleinwoord | woord | punten | Spelling van Nederlandse vormen. |
| 59 | Woordzoeker groot | woord | tijd | Vijftien bij vijftien met twaalf woorden. |
| 60 | Kruiswoord in het klein | puzzel | tijd | Vijf bij vijf, tien woorden. |

## Arcade en reflex (20)

| # | Spel | Soort | Meetlint | Wat het is |
| --- | --- | --- | --- | --- |
| 61 | Slangen met obstakels | arcade | punten | Snelheid plus muren die je moet ontwijken. |
| 62 | Tetris | arcade | punten | Vallende blokken, rijen wegwerken. |
| 63 | Columns | arcade | punten | Drie dezelfde kleuren op een rij, verticaal of diagonaal. |
| 64 | Space Invaders | arcade | punten | Schiet de rijen ruimtewezens weg. |
| 65 | Asteroids | arcade | punten | Schiet rotsen kapot en blijf van de schermrand. |
| 66 | Kikker oversteken | arcade | punten | Spring tussen de auto's door naar de overkant. |
| 67 | Flapper | arcade | punten | Tik om te fladderen en blijf tussen de buizen. |
| 68 | Trampoline | arcade | punten | Spring omhoog, ontwijk de wolken. |
| 69 | Torens stapelen | arcade | punten | Leg het blok precies op de vorige. |
| 70 | Puzzelbubbels | arcade | punten | Schiet drie of meer dezelfde kleuren weg. |
| 71 | Drie op een rij | puzzel | punten | Match-3 met een zetlimiet per level. |
| 72 | Kruimeldief | arcade | punten | Eet alle puntjes en ontwijk de spoken. |
| 73 | Slangenval (Tron) | arcade | gewonnen | Twee slangen, wie het eerst de muur of de ander raakt verliest. |
| 74 | Ballonprikker | arcade | punten | Prik ballonnen voordat ze wegzweven. |
| 75 | Timingslag | arcade | punten | Sla precies op het juiste moment. |
| 76 | Balanceren | arcade | tijd | Houd de plank recht met de muis. |
| 77 | Mikken | arcade | punten | Raak het doel, met wind die meebeweegt. |
| 78 | Blokkenbak (Arkanoid) | arcade | punten | Botsbal met power-ups en extra ballen. |
| 79 | Pong-toernooi | arcade | gewonnen | Best of vijf, oplopende moeilijkheid. |
| 80 | Ruimterace | arcade | tijd | Rijd een parcours af zonder te botsen. |

## Getal en rekenen (10)

| # | Spel | Soort | Meetlint | Wat het is |
| --- | --- | --- | --- | --- |
| 81 | 2048 op 5×5 | getal | punten | Zelfde regels, meer ruimte en meer plannen. |
| 82 | 24 maken | getal | punten | Maak 24 met vier getallen en de vier bewerkingen. |
| 83 | Rekenduel | getal | punten | Jij tegen de computer, sommen onder tijdsdruk. |
| 84 | Tafelrace | getal | tijd | De tafels van 1 tot 12 zo snel mogelijk. |
| 85 | Priemgetallen zoeken | getal | punten | Klik alle priemgetallen weg voor de tijd om is. |
| 86 | Reeksen afmaken | getal | punten | Welk getal komt hierna in de reeks? |
| 87 | Breuken vergelijken | getal | punten | Welke breuk is groter, ook met kommagetallen. |
| 88 | Percentagepuzzel | getal | punten | Rekenkortingen, btw en procenten. |
| 89 | Getallenmolen | getal | punten | Zoek het getal dat aan alle aanwijzingen voldoet. |
| 90 | Bits en bytes | getal | punten | Reken tussen binair, decimaal en hexadecimaal. |

## Geheugen en denken (10)

| # | Spel | Soort | Meetlint | Wat het is |
| --- | --- | --- | --- | --- |
| 91 | Toonreeksen | denken | punten | Onthoud de muzieknoten en tik ze na. |
| 92 | Memory met dieren | puzzel | zetten | Paren zoeken met dieren in plaats van kaarten. |
| 93 | Memory met vlaggen | puzzel | zetten | Paren zoeken en meteen de landen leren. |
| 94 | Woordgeheugen | denken | punten | Onthoud een reeks woorden en tik ze in volgorde na. |
| 95 | Cijfers achterstevoren | denken | punten | Hoe langer de reeks, hoe moeilijker. |
| 96 | Super Mastermind | denken | gewonnen | Zes kleuren, vijf plekken: veel lastiger. |
| 97 | Logische raadsels | denken | punten | Korte raadsels waar nadenken loont. |
| 98 | Wie is het? | denken | zetten | Stel slimme vragen en vind de juiste persoon. |
| 99 | Moordmysterie | denken | zetten | Lees de aanwijzingen en wijs de dader aan. |
| 100 | Ruimtelijk inzicht | denken | punten | Welke vorm past in het gat, of hoe ziet de kubus eruit? |

## Zo gaat een tranche

1. Tien spellen uit deze lijst, elk met `spel.json` + `spel.js`.
2. `python3 scripts/controle-spellen.py` opent en bespeelt ze alle tien in een echte browser.
3. `python3 tests/test_server.py` blijft groen (de telling in de toets gaat mee omhoog).
4. Beelden en de video opnieuw met `python3 scripts/shoot.py`, README bijwerken, pushen.

