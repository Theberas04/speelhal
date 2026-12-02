// Woordzoeker -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "woordzoeker-achterstevoren",
    "naam": "Woordzoeker achterstevoren",
    "icoon": "🔠",
    "uitleg": "Woorden staan omgekeerd."
  },
  {
    "id": "woordzoeker-met-diagonalen",
    "naam": "Woordzoeker met diagonalen",
    "icoon": "🔠",
    "uitleg": "Alles staat schuin."
  },
  {
    "id": "woordzoeker-met-namen",
    "naam": "Woordzoeker met namen",
    "icoon": "👧",
    "uitleg": "Jongens- en meisjesnamen."
  },
  {
    "id": "woordzoeker-met-spreekwoorden",
    "naam": "Woordzoeker met spreekwoorden",
    "icoon": "🗣️",
    "uitleg": "Losse woorden uit gezegdes."
  },
  {
    "id": "woordzoeker-met-tien-woorden",
    "naam": "Woordzoeker met tien woorden",
    "icoon": "🔍",
    "uitleg": "Klein en fijn."
  },
  {
    "id": "woordzoeker-met-twee-thema-s",
    "naam": "Woordzoeker met twee thema's",
    "icoon": "🔠",
    "uitleg": "Twee onderwerpen door elkaar."
  },
  {
    "id": "woordzoeker-met-werkwoorden",
    "naam": "Woordzoeker met werkwoorden",
    "icoon": "🏃",
    "uitleg": "Allemaal werkwoorden."
  },
  {
    "id": "woordzoeker-tegen-de-klok",
    "naam": "Woordzoeker tegen de klok",
    "icoon": "⏱️",
    "uitleg": "Alles binnen drie minuten."
  },
  {
    "id": "woordzoeker-bloemen",
    "naam": "Woordzoeker: bloemen",
    "icoon": "🌸",
    "uitleg": "Alles wat bloeit."
  },
  {
    "id": "woordzoeker-dorpen",
    "naam": "Woordzoeker: dorpen",
    "icoon": "🏡",
    "uitleg": "Van Bathmen tot Zutphen."
  },
  {
    "id": "woordzoeker-eten-2",
    "naam": "Woordzoeker: eten",
    "icoon": "🍲",
    "uitleg": "Van andijvie tot zuurkool."
  },
  {
    "id": "woordzoeker-fruit",
    "naam": "Woordzoeker: fruit",
    "icoon": "🍎",
    "uitleg": "Alles wat zoet is."
  },
  {
    "id": "woordzoeker-gereedschap",
    "naam": "Woordzoeker: gereedschap",
    "icoon": "🔧",
    "uitleg": "Alles uit de schuur."
  },
  {
    "id": "woordzoeker-groenten",
    "naam": "Woordzoeker: groenten",
    "icoon": "🥕",
    "uitleg": "Alles wat groen is."
  },
  {
    "id": "woordzoeker-hoofdsteden",
    "naam": "Woordzoeker: hoofdsteden",
    "icoon": "🏛",
    "uitleg": "Van Brussel tot Warschau."
  },
  {
    "id": "woordzoeker-molens",
    "naam": "Woordzoeker: molens",
    "icoon": "🏡",
    "uitleg": "Alle soorten molens."
  },
  {
    "id": "woordzoeker-provincies",
    "naam": "Woordzoeker: provincies",
    "icoon": "🗺",
    "uitleg": "Alle twaalf."
  },
  {
    "id": "woordzoeker-waternamen",
    "naam": "Woordzoeker: waternamen",
    "icoon": "🌊",
    "uitleg": "Rivieren en meren."
  },
  {
    "id": "woordzoeker-basis",
    "naam": "Woordzoeker",
    "icoon": "🔎",
    "uitleg": "De woorden staan horizontaal, verticaal of schuin in het rooster. Klik het eerste en het laatste vakje van een woord."
  },
  {
    "id": "woordzoeker-20x20",
    "naam": "Woordzoeker 20×20",
    "icoon": "🔠",
    "uitleg": "Groot rooster, veel woorden."
  },
  {
    "id": "woordzoeker-autosport",
    "naam": "Woordzoeker: autosport",
    "icoon": "🔍",
    "uitleg": "Zoek de woorden uit het thema autosport in een letterrooster."
  },
  {
    "id": "woordzoeker-balsporten",
    "naam": "Woordzoeker: balsporten",
    "icoon": "🔍",
    "uitleg": "Zoek de woorden uit het thema balsporten in een letterrooster."
  },
  {
    "id": "woordzoeker-boerderijdieren",
    "naam": "Woordzoeker: boerderijdieren",
    "icoon": "🔎",
    "uitleg": "Zoek de woorden uit het thema boerderijdieren in een letterrooster."
  },
  {
    "id": "woordzoeker-buitenspelen",
    "naam": "Woordzoeker: buitenspelen",
    "icoon": "🔎",
    "uitleg": "Zoek de woorden over buitenspelen in het letterrooster."
  },
  {
    "id": "woordzoeker-feestdagen",
    "naam": "Woordzoeker: feestdagen",
    "icoon": "🔍",
    "uitleg": "Zoek de woorden uit het thema feestdagen in een letterrooster."
  },
  {
    "id": "woordzoeker-geld",
    "naam": "Woordzoeker: geld",
    "icoon": "🔍",
    "uitleg": "Zoek de woorden uit het thema geld in een letterrooster."
  },
  {
    "id": "woordzoeker-geschiedenis",
    "naam": "Woordzoeker: geschiedenis",
    "icoon": "🔍",
    "uitleg": "Zoek de woorden uit het thema geschiedenis in een letterrooster."
  },
  {
    "id": "woordzoeker-gevoelens",
    "naam": "Woordzoeker: gevoelens",
    "icoon": "🔎",
    "uitleg": "Zoek de woorden uit het thema gevoelens in een letterrooster."
  },
  {
    "id": "woordzoeker-huisdieren",
    "naam": "Woordzoeker: huisdieren",
    "icoon": "🔎",
    "uitleg": "Zoek de woorden uit het thema huisdieren in een letterrooster."
  },
  {
    "id": "woordzoeker-insecten",
    "naam": "Woordzoeker: insecten",
    "icoon": "🐾",
    "uitleg": "Zoek de woorden uit het thema insecten in een letterrooster."
  },
  {
    "id": "woordzoeker-kleding",
    "naam": "Woordzoeker: kleding",
    "icoon": "👕",
    "uitleg": "Van sok tot jas."
  },
  {
    "id": "woordzoeker-kunst",
    "naam": "Woordzoeker: kunst",
    "icoon": "🔎",
    "uitleg": "Zoek de woorden uit het thema kunst in een letterrooster."
  },
  {
    "id": "woordzoeker-muziekinstrumenten",
    "naam": "Woordzoeker: muziekinstrumenten",
    "icoon": "🔍",
    "uitleg": "Zoek de woorden uit het thema muziekinstrumenten in een letterrooster."
  },
  {
    "id": "woordzoeker-planten",
    "naam": "Woordzoeker: planten",
    "icoon": "🔍",
    "uitleg": "Zoek de woorden uit het thema planten in een letterrooster."
  },
  {
    "id": "woordzoeker-reizen",
    "naam": "Woordzoeker: reizen",
    "icoon": "🔍",
    "uitleg": "Zoek de woorden uit het thema reizen in een letterrooster."
  },
  {
    "id": "woordzoeker-reptielen",
    "naam": "Woordzoeker: reptielen",
    "icoon": "🔎",
    "uitleg": "Zoek de woorden uit het thema reptielen in een letterrooster."
  },
  {
    "id": "woordzoeker-schoolspullen",
    "naam": "Woordzoeker: schoolspullen",
    "icoon": "🔍",
    "uitleg": "Zoek de woorden uit het thema schoolspullen in een letterrooster."
  },
  {
    "id": "woordzoeker-schoolvakken",
    "naam": "Woordzoeker: schoolvakken",
    "icoon": "🔍",
    "uitleg": "Zoek de woorden uit het thema schoolvakken in een letterrooster."
  },
  {
    "id": "woordzoeker-sport",
    "naam": "Woordzoeker: sport",
    "icoon": "⚽",
    "uitleg": "Alles wat je doet."
  },
  {
    "id": "woordzoeker-sprookjes",
    "naam": "Woordzoeker: sprookjes",
    "icoon": "🔤",
    "uitleg": "Zoek de woorden uit het thema sprookjes in een letterrooster."
  },
  {
    "id": "woordzoeker-techniek",
    "naam": "Woordzoeker: techniek",
    "icoon": "🔍",
    "uitleg": "Zoek de woorden uit het thema techniek in een letterrooster."
  },
  {
    "id": "woordzoeker-vervoer",
    "naam": "Woordzoeker: vervoer",
    "icoon": "🚗",
    "uitleg": "Van fiets tot vliegtuig."
  },
  {
    "id": "woordzoeker-vissen",
    "naam": "Woordzoeker: vissen",
    "icoon": "🐾",
    "uitleg": "Zoek de woorden uit het thema vissen in een letterrooster."
  },
  {
    "id": "woordzoeker-vogels",
    "naam": "Woordzoeker: vogels",
    "icoon": "🦅",
    "uitleg": "Alles wat vliegt."
  },
  {
    "id": "woordzoeker-watersport",
    "naam": "Woordzoeker: watersport",
    "icoon": "🔍",
    "uitleg": "Zoek de woorden uit het thema watersport in een letterrooster."
  },
  {
    "id": "woordzoeker-wintersport",
    "naam": "Woordzoeker: wintersport",
    "icoon": "🔍",
    "uitleg": "Zoek de woorden uit het thema wintersport in een letterrooster."
  },
  {
    "id": "woordzoeker-zeedieren",
    "naam": "Woordzoeker: zeedieren",
    "icoon": "🔎",
    "uitleg": "Zoek de woorden uit het thema zeedieren in een letterrooster."
  },
  {
    "id": "woordzoeker-groot-autosport",
    "naam": "Woordzoeker groot: autosport",
    "icoon": "🔎",
    "uitleg": "Een groot letterrooster met woorden over autosport."
  },
  {
    "id": "woordzoeker-groot-balsporten",
    "naam": "Woordzoeker groot: balsporten",
    "icoon": "🔎",
    "uitleg": "Een groot letterrooster met woorden over balsporten."
  },
  {
    "id": "woordzoeker-groot-beroepen",
    "naam": "Woordzoeker groot: beroepen",
    "icoon": "🔤",
    "uitleg": "Een groot letterrooster met woorden over beroepen."
  },
  {
    "id": "woordzoeker-groot-boerderijdieren",
    "naam": "Woordzoeker groot: boerderijdieren",
    "icoon": "🔎",
    "uitleg": "Een groot letterrooster met woorden over boerderijdieren."
  },
  {
    "id": "woordzoeker-groot-buitenspelen",
    "naam": "Woordzoeker groot: buitenspelen",
    "icoon": "🔎",
    "uitleg": "Een groot letterrooster met woorden over buitenspelen."
  },
  {
    "id": "woordzoeker-groot-dieren",
    "naam": "Woordzoeker groot: dieren",
    "icoon": "🔤",
    "uitleg": "Een groot letterrooster met woorden over dieren."
  },
  {
    "id": "woordzoeker-groot-feestdagen",
    "naam": "Woordzoeker groot: feestdagen",
    "icoon": "🔍",
    "uitleg": "Een groot letterrooster met woorden over feestdagen."
  },
  {
    "id": "woordzoeker-groot-geld",
    "naam": "Woordzoeker groot: geld",
    "icoon": "🔍",
    "uitleg": "Een groot letterrooster met woorden over geld."
  },
  {
    "id": "woordzoeker-groot-geschiedenis",
    "naam": "Woordzoeker groot: geschiedenis",
    "icoon": "🔎",
    "uitleg": "Een groot letterrooster met woorden over geschiedenis."
  },
  {
    "id": "woordzoeker-groot-gevoelens",
    "naam": "Woordzoeker groot: gevoelens",
    "icoon": "🔎",
    "uitleg": "Een groot letterrooster met woorden over gevoelens."
  },
  {
    "id": "woordzoeker-groot-huisdieren",
    "naam": "Woordzoeker groot: huisdieren",
    "icoon": "🔍",
    "uitleg": "Een groot letterrooster met woorden over huisdieren."
  },
  {
    "id": "woordzoeker-groot-insecten",
    "naam": "Woordzoeker groot: insecten",
    "icoon": "🔤",
    "uitleg": "Een groot letterrooster met woorden over insecten."
  },
  {
    "id": "woordzoeker-groot-kleding",
    "naam": "Woordzoeker groot: kleding",
    "icoon": "🔍",
    "uitleg": "Een groot letterrooster met woorden over kleding."
  },
  {
    "id": "woordzoeker-groot-kunst",
    "naam": "Woordzoeker groot: kunst",
    "icoon": "🔎",
    "uitleg": "Een groot letterrooster met woorden over kunst."
  },
  {
    "id": "woordzoeker-groot-landen",
    "naam": "Woordzoeker groot: landen",
    "icoon": "🔍",
    "uitleg": "Een groot letterrooster met woorden over landen."
  },
  {
    "id": "woordzoeker-groot-muziek",
    "naam": "Woordzoeker groot: muziek",
    "icoon": "🔎",
    "uitleg": "Een groot letterrooster met woorden over muziek."
  },
  {
    "id": "woordzoeker-groot-muziekinstrumenten",
    "naam": "Woordzoeker groot: muziekinstrumenten",
    "icoon": "🔍",
    "uitleg": "Een groot letterrooster met woorden over muziekinstrumenten."
  },
  {
    "id": "woordzoeker-groot-planten",
    "naam": "Woordzoeker groot: planten",
    "icoon": "🔍",
    "uitleg": "Een groot letterrooster met woorden over planten."
  },
  {
    "id": "woordzoeker-groot-reizen",
    "naam": "Woordzoeker groot: reizen",
    "icoon": "🔤",
    "uitleg": "Een groot letterrooster met woorden over reizen."
  },
  {
    "id": "woordzoeker-groot-reptielen",
    "naam": "Woordzoeker groot: reptielen",
    "icoon": "🔍",
    "uitleg": "Een groot letterrooster met woorden over reptielen."
  },
  {
    "id": "woordzoeker-groot-schoolspullen",
    "naam": "Woordzoeker groot: schoolspullen",
    "icoon": "🔍",
    "uitleg": "Een groot letterrooster met woorden over schoolspullen."
  },
  {
    "id": "woordzoeker-groot-schoolvakken",
    "naam": "Woordzoeker groot: schoolvakken",
    "icoon": "🔎",
    "uitleg": "Een groot letterrooster met woorden over schoolvakken."
  },
  {
    "id": "woordzoeker-groot-sport",
    "naam": "Woordzoeker groot: sport",
    "icoon": "🔤",
    "uitleg": "Een groot letterrooster met woorden over sport."
  },
  {
    "id": "woordzoeker-groot-sprookjes",
    "naam": "Woordzoeker groot: sprookjes",
    "icoon": "🔤",
    "uitleg": "Een groot letterrooster met woorden over sprookjes."
  },
  {
    "id": "woordzoeker-groot-techniek",
    "naam": "Woordzoeker groot: techniek",
    "icoon": "🔍",
    "uitleg": "Een groot letterrooster met woorden over techniek."
  },
  {
    "id": "woordzoeker-groot-vervoer",
    "naam": "Woordzoeker groot: vervoer",
    "icoon": "🔎",
    "uitleg": "Een groot letterrooster met woorden over vervoer."
  },
  {
    "id": "woordzoeker-groot-vissen",
    "naam": "Woordzoeker groot: vissen",
    "icoon": "🔤",
    "uitleg": "Een groot letterrooster met woorden over vissen."
  },
  {
    "id": "woordzoeker-groot-vogels",
    "naam": "Woordzoeker groot: vogels",
    "icoon": "🔎",
    "uitleg": "Een groot letterrooster met woorden over vogels."
  },
  {
    "id": "woordzoeker-groot-watersport",
    "naam": "Woordzoeker groot: watersport",
    "icoon": "🔎",
    "uitleg": "Een groot letterrooster met woorden over watersport."
  },
  {
    "id": "woordzoeker-groot-wintersport",
    "naam": "Woordzoeker groot: wintersport",
    "icoon": "🔍",
    "uitleg": "Een groot letterrooster met woorden over wintersport."
  },
  {
    "id": "woordzoeker-groot-zeedieren",
    "naam": "Woordzoeker groot: zeedieren",
    "icoon": "🔍",
    "uitleg": "Een groot letterrooster met woorden over zeedieren."
  },
  {
    "id": "woordzoeker-met-kleuren",
    "naam": "Woordzoeker met kleuren",
    "icoon": "🌈",
    "uitleg": "Kleuren erbij zoeken."
  },
  {
    "id": "woordzoeker-beroepen-2",
    "naam": "Woordzoeker: beroepen",
    "icoon": "👷",
    "uitleg": "Vijftien beroepen."
  },
  {
    "id": "woordzoeker-de-boerderij",
    "naam": "Woordzoeker: de boerderij",
    "icoon": "🔍",
    "uitleg": "Zoek de woorden uit het thema de boerderij in een letterrooster."
  },
  {
    "id": "woordzoeker-de-herfst",
    "naam": "Woordzoeker: de herfst",
    "icoon": "🔍",
    "uitleg": "Zoek de woorden uit het thema de herfst in een letterrooster."
  },
  {
    "id": "woordzoeker-de-keuken",
    "naam": "Woordzoeker: de keuken",
    "icoon": "🔍",
    "uitleg": "Zoek de woorden uit het thema de keuken in een letterrooster."
  },
  {
    "id": "woordzoeker-de-lente",
    "naam": "Woordzoeker: de lente",
    "icoon": "🔎",
    "uitleg": "Zoek de woorden uit het thema de lente in een letterrooster."
  },
  {
    "id": "woordzoeker-de-ruimte",
    "naam": "Woordzoeker: de ruimte",
    "icoon": "🔎",
    "uitleg": "Zoek de woorden over de ruimte in het letterrooster."
  },
  {
    "id": "woordzoeker-de-winter",
    "naam": "Woordzoeker: de winter",
    "icoon": "🔍",
    "uitleg": "Zoek de woorden uit het thema de winter in een letterrooster."
  },
  {
    "id": "woordzoeker-de-zomer",
    "naam": "Woordzoeker: de zomer",
    "icoon": "⚽",
    "uitleg": "Zoek de woorden uit het thema de zomer in een letterrooster."
  },
  {
    "id": "woordzoeker-dieren-2",
    "naam": "Woordzoeker: dieren",
    "icoon": "🐘",
    "uitleg": "Vijftien dieren verstoppen."
  },
  {
    "id": "woordzoeker-het-lichaam",
    "naam": "Woordzoeker: het lichaam",
    "icoon": "🔎",
    "uitleg": "Zoek de woorden uit het thema het lichaam in een letterrooster."
  },
  {
    "id": "woordzoeker-landen-2",
    "naam": "Woordzoeker: landen",
    "icoon": "🌍",
    "uitleg": "Wereldwijd zoeken."
  },
  {
    "id": "woordzoeker-muziek-2",
    "naam": "Woordzoeker: muziek",
    "icoon": "🎵",
    "uitleg": "Instrumenten en muziekwoorden."
  },
  {
    "id": "woordzoeker-wilde-dieren",
    "naam": "Woordzoeker: wilde dieren",
    "icoon": "🔎",
    "uitleg": "Zoek de woorden uit het thema wilde dieren in een letterrooster."
  },
  {
    "id": "woordzoeker-groot-de-boerderij",
    "naam": "Woordzoeker groot: de boerderij",
    "icoon": "🔎",
    "uitleg": "Een groot letterrooster met woorden over de boerderij."
  },
  {
    "id": "woordzoeker-groot-de-herfst",
    "naam": "Woordzoeker groot: de herfst",
    "icoon": "🔎",
    "uitleg": "Een groot letterrooster met woorden over de herfst."
  },
  {
    "id": "woordzoeker-groot-de-keuken",
    "naam": "Woordzoeker groot: de keuken",
    "icoon": "🔍",
    "uitleg": "Een groot letterrooster met woorden over de keuken."
  },
  {
    "id": "woordzoeker-groot-de-lente",
    "naam": "Woordzoeker groot: de lente",
    "icoon": "🔍",
    "uitleg": "Een groot letterrooster met woorden over de lente."
  },
  {
    "id": "woordzoeker-groot-de-ruimte",
    "naam": "Woordzoeker groot: de ruimte",
    "icoon": "🔎",
    "uitleg": "Een groot letterrooster met woorden over de ruimte."
  },
  {
    "id": "woordzoeker-groot-de-winter",
    "naam": "Woordzoeker groot: de winter",
    "icoon": "🔎",
    "uitleg": "Een groot letterrooster met woorden over de winter."
  },
  {
    "id": "woordzoeker-groot-de-zomer",
    "naam": "Woordzoeker groot: de zomer",
    "icoon": "🔤",
    "uitleg": "Een groot letterrooster met woorden over de zomer."
  },
  {
    "id": "woordzoeker-groot-het-lichaam",
    "naam": "Woordzoeker groot: het lichaam",
    "icoon": "🔎",
    "uitleg": "Een groot letterrooster met woorden over het lichaam."
  },
  {
    "id": "woordzoeker-groot-wilde-dieren",
    "naam": "Woordzoeker groot: wilde dieren",
    "icoon": "🔎",
    "uitleg": "Een groot letterrooster met woorden over wilde dieren."
  },
  {
    "id": "woordzoeker-eten-en-drinken",
    "naam": "Woordzoeker: eten en drinken",
    "icoon": "🍎",
    "uitleg": "Zoek de woorden uit het thema eten en drinken in een letterrooster."
  },
  {
    "id": "woordzoeker-feest-en-taart",
    "naam": "Woordzoeker: feest en taart",
    "icoon": "⚽",
    "uitleg": "Zoek de woorden uit het thema feest en taart in een letterrooster."
  },
  {
    "id": "woordzoeker-film-en-televisie",
    "naam": "Woordzoeker: film en televisie",
    "icoon": "🔤",
    "uitleg": "Zoek de woorden uit het thema film en televisie in een letterrooster."
  },
  {
    "id": "woordzoeker-huis-en-tuin",
    "naam": "Woordzoeker: huis en tuin",
    "icoon": "🔍",
    "uitleg": "Zoek de woorden uit het thema huis en tuin in een letterrooster."
  },
  {
    "id": "woordzoeker-kleuren-en-vormen",
    "naam": "Woordzoeker: kleuren en vormen",
    "icoon": "🔍",
    "uitleg": "Zoek de woorden uit het thema kleuren en vormen in een letterrooster."
  },
  {
    "id": "woordzoeker-provincies-en-steden",
    "naam": "Woordzoeker: provincies en steden",
    "icoon": "🔍",
    "uitleg": "Zoek de woorden uit het thema provincies en steden in een letterrooster."
  },
  {
    "id": "woordzoeker-weer-en-seizoenen",
    "naam": "Woordzoeker: weer en seizoenen",
    "icoon": "🔎",
    "uitleg": "Zoek de woorden uit het thema weer en seizoenen in een letterrooster."
  },
  {
    "id": "woordzoeker-groot-eten-en-drinken",
    "naam": "Woordzoeker groot: eten en drinken",
    "icoon": "🍎",
    "uitleg": "Een groot letterrooster met woorden over eten en drinken."
  },
  {
    "id": "woordzoeker-groot-feest-en-taart",
    "naam": "Woordzoeker groot: feest en taart",
    "icoon": "🔤",
    "uitleg": "Een groot letterrooster met woorden over feest en taart."
  },
  {
    "id": "woordzoeker-groot-film-en-televisie",
    "naam": "Woordzoeker groot: film en televisie",
    "icoon": "🔤",
    "uitleg": "Een groot letterrooster met woorden over film en televisie."
  },
  {
    "id": "woordzoeker-groot-huis-en-tuin",
    "naam": "Woordzoeker groot: huis en tuin",
    "icoon": "🔎",
    "uitleg": "Een groot letterrooster met woorden over huis en tuin."
  },
  {
    "id": "woordzoeker-groot-kleuren-en-vormen",
    "naam": "Woordzoeker groot: kleuren en vormen",
    "icoon": "🔍",
    "uitleg": "Een groot letterrooster met woorden over kleuren en vormen."
  },
  {
    "id": "woordzoeker-groot-provincies-en-steden",
    "naam": "Woordzoeker groot: provincies en steden",
    "icoon": "🔎",
    "uitleg": "Een groot letterrooster met woorden over provincies en steden."
  },
  {
    "id": "woordzoeker-groot-weer-en-seizoenen",
    "naam": "Woordzoeker groot: weer en seizoenen",
    "icoon": "🧰",
    "uitleg": "Een groot letterrooster met woorden over weer en seizoenen."
  },
  {
    "id": "woordzoeker-bij-ons-in-nederland",
    "naam": "Woordzoeker: bij ons in Nederland",
    "icoon": "🔍",
    "uitleg": "Zoek de woorden uit het thema bij ons in Nederland in een letterrooster."
  },
  {
    "id": "woordzoeker-groot-bij-ons-in-nederland",
    "naam": "Woordzoeker groot: bij ons in Nederland",
    "icoon": "🔎",
    "uitleg": "Een groot letterrooster met woorden over bij ons in Nederland."
  }
];

  var vlak = document.getElementById("vlak");
  vlak.classList.add("bundel-vlak");
  vlak.innerHTML =
    '<div class="bundel">' +
      '<div class="bundel-balk">' +
        '<input id="bundel-zoek" type="search" placeholder="Zoek een variant..." autocomplete="off">' +
        '<span id="bundel-telling" class="klad"></span>' +
      "</div>" +
      '<div id="bundel-rooster" class="bundel-rooster"></div>' +
    "</div>" +
    '<div id="bundel-spel" class="bundel-spel verborgen">' +
      '<div class="bundel-kop">' +
        '<button id="bundel-terug" class="knopje klein">\u2190 Overzicht</button>' +
        '<strong id="bundel-kies"></strong>' +
      "</div>" +
      '<iframe id="bundel-frame" title="Spel" src="about:blank"></iframe>' +
    "</div>";

  var rooster = document.getElementById("bundel-rooster");
  var frame = document.getElementById("bundel-frame");
  var spelvak = document.getElementById("bundel-spel");
  var menu = vlak.querySelector(".bundel");
  var versie = (function () {
    var eigen = document.currentScript && document.currentScript.src || "";
    var m = /\?v=([^&]+)/.exec(eigen);
    return m ? m[1] : "1";
  })();

  function toon(lijst) {
    document.getElementById("bundel-telling").textContent =
      lijst.length + " van " + SPELEN.length + " varianten";
    rooster.innerHTML = "";
    lijst.forEach(function (spel) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "bundelkaart";
      knop.innerHTML = '<span class="teken">' + (spel.icoon || "\u{1F3AE}") + "</span>" +
        "<span><strong>" + spel.naam + "</strong>" +
        (spel.uitleg ? "<small>" + spel.uitleg + "</small>" : "") + "</span>";
      knop.addEventListener("click", function () { kies(spel); });
      rooster.appendChild(knop);
    });
  }

  function zoek() {
    var vraag = document.getElementById("bundel-zoek").value.trim().toLowerCase();
    if (!vraag) { toon(SPELEN); return; }
    toon(SPELEN.filter(function (s) {
      return (s.naam + " " + (s.uitleg || "")).toLowerCase().indexOf(vraag) >= 0;
    }));
  }

  function kies(spel) {
    document.getElementById("bundel-kies").textContent = spel.icoon + "  " + spel.naam;
    frame.src = "/spel/" + spel.id + "/?v=" + encodeURIComponent(versie);
    spelvak.classList.remove("verborgen");
    menu.classList.add("verborgen");
    frame.focus();
  }

  function terug() {
    frame.src = "about:blank";
    spelvak.classList.add("verborgen");
    menu.classList.remove("verborgen");
  }

  document.getElementById("bundel-zoek").addEventListener("input", zoek);
  document.getElementById("bundel-terug").addEventListener("click", terug);

  // Het gekozen spel meldt zijn score aan dit spel; die geven we door aan de
  // speelhal, zodat er één score per verzameling ontstaat.
  window.addEventListener("message", function (gebeurtenis) {
    var gegevens = gebeurtenis.data || {};
    if (!gegevens.speelhal || !window.Speelhal) return;
    if (gegevens.speelhal === "bezig") window.Speelhal.bezig(gegevens.score);
    else if (gegevens.speelhal === "klaar") window.Speelhal.klaar(gegevens);
  });

  // Opnieuw (het knopje in de balk van de speelhal) zet het menu weer voor.
  window.spelOpnieuw = terug;
  toon(SPELEN);
})();
