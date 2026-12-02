// Een -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "balanceren-op-een-bal",
    "naam": "Balanceren op een bal",
    "icoon": "🤸",
    "uitleg": "Blijf zo lang mogelijk staan."
  },
  {
    "id": "balanceren-op-een-lijn",
    "naam": "Balanceren op een lijn",
    "icoon": "🤹",
    "uitleg": "Houd de bal in balans op de lijn."
  },
  {
    "id": "basketbal-in-een-minuut",
    "naam": "Basketbal in één minuut",
    "icoon": "🏀",
    "uitleg": "Zoveel mogelijk manden in een minuut."
  },
  {
    "id": "begin-van-een-kaartspel",
    "naam": "Begin van een kaartspel",
    "icoon": "🃏",
    "uitleg": "Kaartspel: begin van een kaartspel -- speel het uit tegen de computer."
  },
  {
    "id": "beroepen-uit-een-zin-raden",
    "naam": "Beroepen: uit een zin raden",
    "icoon": "👨",
    "uitleg": "Wat doet deze persoon?"
  },
  {
    "id": "blikgooien-op-een-toren",
    "naam": "Blikgooien op een toren",
    "icoon": "🥫",
    "uitleg": "Gooi de ballen en raak de blikken toren."
  },
  {
    "id": "blokjes-breken-met-een-bal",
    "naam": "Blokjes breken met een bal",
    "icoon": "🧱",
    "uitleg": "Klassiek batje-en-bal."
  },
  {
    "id": "bordspel-drie-op-een-rij-groot",
    "naam": "Bordspel: drie op een rij groot",
    "icoon": "❌",
    "uitleg": "Speel bordspel: drie op een rij groot uit tegen de computer."
  },
  {
    "id": "bordspel-negen-op-een-rij",
    "naam": "Bordspel: negen op een rij",
    "icoon": "❌",
    "uitleg": "Speel bordspel: negen op een rij uit tegen de computer."
  },
  {
    "id": "bordspel-vier-op-een-rij",
    "naam": "Bordspel: vier op een rij",
    "icoon": "🔴",
    "uitleg": "Speel bordspel: vier op een rij uit tegen de computer."
  },
  {
    "id": "bordspel-vijf-op-een-rij",
    "naam": "Bordspel: vijf op een rij",
    "icoon": "♟️",
    "uitleg": "Speel bordspel: vijf op een rij uit tegen de computer."
  },
  {
    "id": "boter-kaas-en-eieren-4-op-een-rij",
    "naam": "Boter-kaas-en-eieren 4 op een rij",
    "icoon": "❌",
    "uitleg": "Bordspel: boter-kaas-en-eieren 4 op een rij -- speel het uit tegen de computer."
  },
  {
    "id": "bowlen-voor-een-strike",
    "naam": "Bowlen voor een strike",
    "icoon": "🎳",
    "uitleg": "Rol de bal en haal de kegels om."
  },
  {
    "id": "breakout-met-een-baas",
    "naam": "Breakout met een baas",
    "icoon": "👾",
    "uitleg": "Elke tien niveaus wacht een baas met veel levens."
  },
  {
    "id": "catan-met-een-computer-tegenstander",
    "naam": "Catan met een computer-tegenstander",
    "icoon": "🏆",
    "uitleg": "Bordspel: catan met een computer-tegenstander -- speel het uit tegen de computer."
  },
  {
    "id": "een-lijn-trekken",
    "naam": "Een lijn trekken",
    "icoon": "➰",
    "uitleg": "Trek één lijn door alle vakjes."
  },
  {
    "id": "geheugen-voorwerpen-in-een-kamer",
    "naam": "Geheugen: voorwerpen in een kamer",
    "icoon": "🏠",
    "uitleg": "Wat lag waar?"
  },
  {
    "id": "gemiddelde-van-een-reeks-2",
    "naam": "Gemiddelde van een reeks",
    "icoon": "📊",
    "uitleg": "Met veel getallen."
  },
  {
    "id": "kansen-met-een-munt",
    "naam": "Kansen met een munt",
    "icoon": "🪙",
    "uitleg": "Kop of munt."
  },
  {
    "id": "lopen-op-een-lijn",
    "naam": "Lopen op een lijn",
    "icoon": "🚶",
    "uitleg": "Blijf op het koord."
  },
  {
    "id": "mollen-met-een-hamer",
    "naam": "Mollen met een hamer",
    "icoon": "🔨",
    "uitleg": "Mept de mollen zo snel mogelijk."
  },
  {
    "id": "patronen-in-een-rooster",
    "naam": "Patronen in een rooster",
    "icoon": "🧮",
    "uitleg": "Welk vakje hoort er te staan?"
  },
  {
    "id": "patronen-in-een-matrix",
    "naam": "Patronen: in een matrix",
    "icoon": "🔲",
    "uitleg": "Rijen en kolommen samen."
  },
  {
    "id": "percentage-van-een-getal",
    "naam": "Percentage van een getal",
    "icoon": "💯",
    "uitleg": "Snel rekenen met procenten."
  },
  {
    "id": "plaatsen-onthouden-op-een-kaart",
    "naam": "Plaatsen onthouden op een kaart",
    "icoon": "🗺",
    "uitleg": "Onthoud waar de steden liggen."
  },
  {
    "id": "puzzel-met-een-geheim",
    "naam": "Puzzel met een geheim",
    "icoon": "🔍",
    "uitleg": "Onderweg kom je letters tegen die samen een woord vormen."
  },
  {
    "id": "puzzel-op-een-cirkelrooster",
    "naam": "Puzzel op een cirkelrooster",
    "icoon": "⭕",
    "uitleg": "Een puzzel op een rooster van cirkels."
  },
  {
    "id": "puzzel-op-een-driehoekrooster",
    "naam": "Puzzel op een driehoekrooster",
    "icoon": "🔺",
    "uitleg": "Een puzzel op een rooster van driehoeken."
  },
  {
    "id": "puzzel-op-een-onregelmatigrooster",
    "naam": "Puzzel op een onregelmatigrooster",
    "icoon": "🧩",
    "uitleg": "Een puzzel op een rooster met ongelijke vakjes."
  },
  {
    "id": "puzzel-op-een-rooster",
    "naam": "Puzzel op een rooster",
    "icoon": "▦",
    "uitleg": "Teken het voorbeeld na op het rooster."
  },
  {
    "id": "puzzel-op-een-ruitrooster",
    "naam": "Puzzel op een ruitrooster",
    "icoon": "🔶",
    "uitleg": "Een puzzel op een ruitvormig rooster."
  },
  {
    "id": "puzzel-op-een-zeshoekrooster",
    "naam": "Puzzel op een zeshoekrooster",
    "icoon": "⬡",
    "uitleg": "Een puzzel op een honingraatrooster."
  },
  {
    "id": "schaakmat-in-een",
    "naam": "Schaakmat in één",
    "icoon": "♔",
    "uitleg": "Vind de zet die zwart meteen schaakmat zet."
  },
  {
    "id": "spot-het-verschil-in-een-rij",
    "naam": "Spot het verschil in een rij",
    "icoon": "👀",
    "uitleg": "Eén teken wijkt af."
  },
  {
    "id": "tangram-met-een-voorbeeld",
    "naam": "Tangram met een voorbeeld",
    "icoon": "🧩",
    "uitleg": "Leg de figuur precies na."
  },
  {
    "id": "verbind-de-stippen-tot-een-tekening",
    "naam": "Verbind de stippen tot een tekening",
    "icoon": "🧵",
    "uitleg": "Trek lijnen tussen de genummerde stippen."
  },
  {
    "id": "vier-op-een-rij-8x8",
    "naam": "Vier op een rij 8x8",
    "icoon": "🔴",
    "uitleg": "Laat vier schijven op een rij vallen op een groter bord."
  },
  {
    "id": "vier-op-een-rij-extra",
    "naam": "Vier op een rij extra",
    "icoon": "🔵",
    "uitleg": "Maak als eerste vier op een rij op een groot bord."
  },
  {
    "id": "vier-op-een-rij-met-blokkade",
    "naam": "Vier op een rij met blokkade",
    "icoon": "🔴",
    "uitleg": "Er staat een steen in de weg."
  },
  {
    "id": "vijf-op-een-rij-15x15",
    "naam": "Vijf op een rij 15x15",
    "icoon": "⚫",
    "uitleg": "Gomoku op het grote bord: vijf op een rij."
  },
  {
    "id": "vijf-op-een-rij-met-drie-spelers",
    "naam": "Vijf op een rij met drie spelers",
    "icoon": "🟣",
    "uitleg": "Met zijn drieën op één bord."
  },
  {
    "id": "vliegen-met-een-straaljager",
    "naam": "Vliegen met een straaljager",
    "icoon": "✈️",
    "uitleg": "Schiet en ontwijk tegelijk."
  },
  {
    "id": "vouwen-een-keer",
    "naam": "Vouwen: één keer",
    "icoon": "📄",
    "uitleg": "Wat zie je door het gat?"
  },
  {
    "id": "werken-met-een-sleutel",
    "naam": "Werken met een sleutel",
    "icoon": "🔓",
    "uitleg": "Lees de boodschap met het juiste alfabet."
  },
  {
    "id": "woord-in-een-doolhof",
    "naam": "Woord in een doolhof",
    "icoon": "🌀",
    "uitleg": "Vind de woorden langs de letters."
  },
  {
    "id": "zoek-de-paren-in-een-wirwar",
    "naam": "Zoek de paren in een wirwar",
    "icoon": "🔍",
    "uitleg": "Vind de twee gelijke voorwerpen tussen de andere."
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
