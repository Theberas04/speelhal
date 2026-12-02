// Galgje -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "galgje-met-onderwerpen",
    "naam": "Galgje met onderwerpen",
    "icoon": "🎭",
    "uitleg": "Kies een onderwerp: dieren, eten of landen."
  },
  {
    "id": "galgje-basis",
    "naam": "Galgje",
    "icoon": "🔤",
    "uitleg": "Raad het Nederlandse woord letter voor letter. Je mag het tien keer mis hebben."
  },
  {
    "id": "galgje-autosport",
    "naam": "Galgje: autosport",
    "icoon": "🨢",
    "uitleg": "Raad het woord uit het thema autosport letter voor letter."
  },
  {
    "id": "galgje-balsporten",
    "naam": "Galgje: balsporten",
    "icoon": "🪢",
    "uitleg": "Raad het woord uit het thema balsporten letter voor letter."
  },
  {
    "id": "galgje-beroepen",
    "naam": "Galgje: beroepen",
    "icoon": "🪢",
    "uitleg": "Raad het woord uit het thema beroepen letter voor letter."
  },
  {
    "id": "galgje-boerderijdieren",
    "naam": "Galgje: boerderijdieren",
    "icoon": "🔤",
    "uitleg": "Raad het woord uit het thema boerderijdieren letter voor letter."
  },
  {
    "id": "galgje-buitenspelen",
    "naam": "Galgje: buitenspelen",
    "icoon": "🎯",
    "uitleg": "Raad het woord uit het thema buitenspelen letter voor letter."
  },
  {
    "id": "galgje-dieren",
    "naam": "Galgje: dieren",
    "icoon": "🔤",
    "uitleg": "Raad het woord uit het thema dieren letter voor letter."
  },
  {
    "id": "galgje-feestdagen",
    "naam": "Galgje: feestdagen",
    "icoon": "🎯",
    "uitleg": "Raad het woord uit het thema feestdagen letter voor letter."
  },
  {
    "id": "galgje-geld",
    "naam": "Galgje: geld",
    "icoon": "🎯",
    "uitleg": "Raad het woord uit het thema geld letter voor letter."
  },
  {
    "id": "galgje-geschiedenis",
    "naam": "Galgje: geschiedenis",
    "icoon": "🨢",
    "uitleg": "Raad het woord uit het thema geschiedenis letter voor letter."
  },
  {
    "id": "galgje-gevoelens",
    "naam": "Galgje: gevoelens",
    "icoon": "🎯",
    "uitleg": "Raad het woord uit het thema gevoelens letter voor letter."
  },
  {
    "id": "galgje-huisdieren",
    "naam": "Galgje: huisdieren",
    "icoon": "🎯",
    "uitleg": "Raad het woord uit het thema huisdieren letter voor letter."
  },
  {
    "id": "galgje-insecten",
    "naam": "Galgje: insecten",
    "icoon": "🔤",
    "uitleg": "Raad het woord uit het thema insecten letter voor letter."
  },
  {
    "id": "galgje-kleding",
    "naam": "Galgje: kleding",
    "icoon": "👕",
    "uitleg": "Raad het woord uit het thema kleding letter voor letter."
  },
  {
    "id": "galgje-kunst",
    "naam": "Galgje: kunst",
    "icoon": "🎯",
    "uitleg": "Raad het woord uit het thema kunst letter voor letter."
  },
  {
    "id": "galgje-landen",
    "naam": "Galgje: landen",
    "icoon": "🔤",
    "uitleg": "Raad het woord uit het thema landen letter voor letter."
  },
  {
    "id": "galgje-muziek",
    "naam": "Galgje: muziek",
    "icoon": "🎵",
    "uitleg": "Raad het woord uit het thema muziek letter voor letter."
  },
  {
    "id": "galgje-muziekinstrumenten",
    "naam": "Galgje: muziekinstrumenten",
    "icoon": "🪝",
    "uitleg": "Raad het woord uit het thema muziekinstrumenten letter voor letter."
  },
  {
    "id": "galgje-planten",
    "naam": "Galgje: planten",
    "icoon": "🟩",
    "uitleg": "Raad het woord uit het thema planten letter voor letter."
  },
  {
    "id": "galgje-reizen",
    "naam": "Galgje: reizen",
    "icoon": "🔤",
    "uitleg": "Raad het woord uit het thema reizen letter voor letter."
  },
  {
    "id": "galgje-reptielen",
    "naam": "Galgje: reptielen",
    "icoon": "🪢",
    "uitleg": "Raad het woord uit het thema reptielen letter voor letter."
  },
  {
    "id": "galgje-schoolspullen",
    "naam": "Galgje: schoolspullen",
    "icoon": "🎯",
    "uitleg": "Raad het woord uit het thema schoolspullen letter voor letter."
  },
  {
    "id": "galgje-schoolvakken",
    "naam": "Galgje: schoolvakken",
    "icoon": "🎯",
    "uitleg": "Raad het woord uit het thema schoolvakken letter voor letter."
  },
  {
    "id": "galgje-sport",
    "naam": "Galgje: sport",
    "icoon": "🪢",
    "uitleg": "Raad het woord uit het thema sport letter voor letter."
  },
  {
    "id": "galgje-sprookjes",
    "naam": "Galgje: sprookjes",
    "icoon": "🔤",
    "uitleg": "Raad het woord uit het thema sprookjes letter voor letter."
  },
  {
    "id": "galgje-techniek",
    "naam": "Galgje: techniek",
    "icoon": "🎯",
    "uitleg": "Raad het woord uit het thema techniek letter voor letter."
  },
  {
    "id": "galgje-vervoer",
    "naam": "Galgje: vervoer",
    "icoon": "😡",
    "uitleg": "Raad het woord uit het thema vervoer letter voor letter."
  },
  {
    "id": "galgje-vissen",
    "naam": "Galgje: vissen",
    "icoon": "🔤",
    "uitleg": "Raad het woord uit het thema vissen letter voor letter."
  },
  {
    "id": "galgje-vogels",
    "naam": "Galgje: vogels",
    "icoon": "🔤",
    "uitleg": "Raad het woord uit het thema vogels letter voor letter."
  },
  {
    "id": "galgje-watersport",
    "naam": "Galgje: watersport",
    "icoon": "🨢",
    "uitleg": "Raad het woord uit het thema watersport letter voor letter."
  },
  {
    "id": "galgje-wintersport",
    "naam": "Galgje: wintersport",
    "icoon": "🪝",
    "uitleg": "Raad het woord uit het thema wintersport letter voor letter."
  },
  {
    "id": "galgje-zeedieren",
    "naam": "Galgje: zeedieren",
    "icoon": "🪢",
    "uitleg": "Raad het woord uit het thema zeedieren letter voor letter."
  },
  {
    "id": "galgje-de-boerderij",
    "naam": "Galgje: de boerderij",
    "icoon": "🨢",
    "uitleg": "Raad het woord uit het thema de boerderij letter voor letter."
  },
  {
    "id": "galgje-de-herfst",
    "naam": "Galgje: de herfst",
    "icoon": "🧵",
    "uitleg": "Raad het woord uit het thema de herfst letter voor letter."
  },
  {
    "id": "galgje-de-keuken",
    "naam": "Galgje: de keuken",
    "icoon": "🎯",
    "uitleg": "Raad het woord uit het thema de keuken letter voor letter."
  },
  {
    "id": "galgje-de-lente",
    "naam": "Galgje: de lente",
    "icoon": "🎯",
    "uitleg": "Raad het woord uit het thema de lente letter voor letter."
  },
  {
    "id": "galgje-de-ruimte",
    "naam": "Galgje: de ruimte",
    "icoon": "🎯",
    "uitleg": "Raad het woord uit het thema de ruimte letter voor letter."
  },
  {
    "id": "galgje-de-winter",
    "naam": "Galgje: de winter",
    "icoon": "🧵",
    "uitleg": "Raad het woord uit het thema de winter letter voor letter."
  },
  {
    "id": "galgje-de-zomer",
    "naam": "Galgje: de zomer",
    "icoon": "🪢",
    "uitleg": "Raad het woord uit het thema de zomer letter voor letter."
  },
  {
    "id": "galgje-het-lichaam",
    "naam": "Galgje: het lichaam",
    "icoon": "🎯",
    "uitleg": "Raad het woord uit het thema het lichaam letter voor letter."
  },
  {
    "id": "galgje-wilde-dieren",
    "naam": "Galgje: wilde dieren",
    "icoon": "🔤",
    "uitleg": "Raad het woord uit het thema wilde dieren letter voor letter."
  },
  {
    "id": "galgje-met-hints-autosport",
    "naam": "Galgje met hints: autosport",
    "icoon": "💡",
    "uitleg": "Galgje over autosport, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-balsporten",
    "naam": "Galgje met hints: balsporten",
    "icoon": "🪢",
    "uitleg": "Galgje over balsporten, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-beroepen",
    "naam": "Galgje met hints: beroepen",
    "icoon": "🪢",
    "uitleg": "Galgje over beroepen, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-boerderijdieren",
    "naam": "Galgje met hints: boerderijdieren",
    "icoon": "💡",
    "uitleg": "Galgje over boerderijdieren, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-buitenspelen",
    "naam": "Galgje met hints: buitenspelen",
    "icoon": "💡",
    "uitleg": "Galgje over buitenspelen, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-dieren",
    "naam": "Galgje met hints: dieren",
    "icoon": "🔤",
    "uitleg": "Galgje over dieren, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-feestdagen",
    "naam": "Galgje met hints: feestdagen",
    "icoon": "🎯",
    "uitleg": "Galgje over feestdagen, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-geld",
    "naam": "Galgje met hints: geld",
    "icoon": "🎯",
    "uitleg": "Galgje over geld, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-geschiedenis",
    "naam": "Galgje met hints: geschiedenis",
    "icoon": "💡",
    "uitleg": "Galgje over geschiedenis, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-gevoelens",
    "naam": "Galgje met hints: gevoelens",
    "icoon": "🎯",
    "uitleg": "Galgje over gevoelens, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-huisdieren",
    "naam": "Galgje met hints: huisdieren",
    "icoon": "💡",
    "uitleg": "Galgje over huisdieren, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-insecten",
    "naam": "Galgje met hints: insecten",
    "icoon": "🔤",
    "uitleg": "Galgje over insecten, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-kleding",
    "naam": "Galgje met hints: kleding",
    "icoon": "👕",
    "uitleg": "Galgje over kleding, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-kunst",
    "naam": "Galgje met hints: kunst",
    "icoon": "🎯",
    "uitleg": "Galgje over kunst, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-landen",
    "naam": "Galgje met hints: landen",
    "icoon": "🔤",
    "uitleg": "Galgje over landen, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-muziek",
    "naam": "Galgje met hints: muziek",
    "icoon": "🎵",
    "uitleg": "Galgje over muziek, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-muziekinstrumenten",
    "naam": "Galgje met hints: muziekinstrumenten",
    "icoon": "🪝",
    "uitleg": "Galgje over muziekinstrumenten, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-planten",
    "naam": "Galgje met hints: planten",
    "icoon": "🟩",
    "uitleg": "Galgje over planten, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-reizen",
    "naam": "Galgje met hints: reizen",
    "icoon": "🔤",
    "uitleg": "Galgje over reizen, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-reptielen",
    "naam": "Galgje met hints: reptielen",
    "icoon": "💡",
    "uitleg": "Galgje over reptielen, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-schoolspullen",
    "naam": "Galgje met hints: schoolspullen",
    "icoon": "🎯",
    "uitleg": "Galgje over schoolspullen, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-schoolvakken",
    "naam": "Galgje met hints: schoolvakken",
    "icoon": "🎯",
    "uitleg": "Galgje over schoolvakken, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-sport",
    "naam": "Galgje met hints: sport",
    "icoon": "🪢",
    "uitleg": "Galgje over sport, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-sprookjes",
    "naam": "Galgje met hints: sprookjes",
    "icoon": "🔤",
    "uitleg": "Galgje over sprookjes, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-techniek",
    "naam": "Galgje met hints: techniek",
    "icoon": "🎯",
    "uitleg": "Galgje over techniek, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-vervoer",
    "naam": "Galgje met hints: vervoer",
    "icoon": "😡",
    "uitleg": "Galgje over vervoer, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-vissen",
    "naam": "Galgje met hints: vissen",
    "icoon": "🔤",
    "uitleg": "Galgje over vissen, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-vogels",
    "naam": "Galgje met hints: vogels",
    "icoon": "💡",
    "uitleg": "Galgje over vogels, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-watersport",
    "naam": "Galgje met hints: watersport",
    "icoon": "💡",
    "uitleg": "Galgje over watersport, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-wintersport",
    "naam": "Galgje met hints: wintersport",
    "icoon": "🪝",
    "uitleg": "Galgje over wintersport, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-zeedieren",
    "naam": "Galgje met hints: zeedieren",
    "icoon": "💡",
    "uitleg": "Galgje over zeedieren, met een hint bij elke fout."
  },
  {
    "id": "galgje-eten-en-drinken",
    "naam": "Galgje: eten en drinken",
    "icoon": "🍽️",
    "uitleg": "Raad het woord uit het thema eten en drinken letter voor letter."
  },
  {
    "id": "galgje-feest-en-taart",
    "naam": "Galgje: feest en taart",
    "icoon": "🪢",
    "uitleg": "Raad het woord uit het thema feest en taart letter voor letter."
  },
  {
    "id": "galgje-film-en-televisie",
    "naam": "Galgje: film en televisie",
    "icoon": "🔤",
    "uitleg": "Raad het woord uit het thema film en televisie letter voor letter."
  },
  {
    "id": "galgje-huis-en-tuin",
    "naam": "Galgje: huis en tuin",
    "icoon": "🎯",
    "uitleg": "Raad het woord uit het thema huis en tuin letter voor letter."
  },
  {
    "id": "galgje-kleuren-en-vormen",
    "naam": "Galgje: kleuren en vormen",
    "icoon": "🔤",
    "uitleg": "Raad het woord uit het thema kleuren en vormen letter voor letter."
  },
  {
    "id": "galgje-provincies-en-steden",
    "naam": "Galgje: provincies en steden",
    "icoon": "🎯",
    "uitleg": "Raad het woord uit het thema provincies en steden letter voor letter."
  },
  {
    "id": "galgje-weer-en-seizoenen",
    "naam": "Galgje: weer en seizoenen",
    "icoon": "🧢",
    "uitleg": "Raad het woord uit het thema weer en seizoenen letter voor letter."
  },
  {
    "id": "galgje-met-hints-de-boerderij",
    "naam": "Galgje met hints: de boerderij",
    "icoon": "💡",
    "uitleg": "Galgje over de boerderij, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-de-herfst",
    "naam": "Galgje met hints: de herfst",
    "icoon": "💡",
    "uitleg": "Galgje over de herfst, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-de-keuken",
    "naam": "Galgje met hints: de keuken",
    "icoon": "🎯",
    "uitleg": "Galgje over de keuken, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-de-lente",
    "naam": "Galgje met hints: de lente",
    "icoon": "💡",
    "uitleg": "Galgje over de lente, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-de-ruimte",
    "naam": "Galgje met hints: de ruimte",
    "icoon": "💡",
    "uitleg": "Galgje over de ruimte, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-de-winter",
    "naam": "Galgje met hints: de winter",
    "icoon": "💡",
    "uitleg": "Galgje over de winter, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-de-zomer",
    "naam": "Galgje met hints: de zomer",
    "icoon": "🪢",
    "uitleg": "Galgje over de zomer, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-het-lichaam",
    "naam": "Galgje met hints: het lichaam",
    "icoon": "🎯",
    "uitleg": "Galgje over het lichaam, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-wilde-dieren",
    "naam": "Galgje met hints: wilde dieren",
    "icoon": "💡",
    "uitleg": "Galgje over wilde dieren, met een hint bij elke fout."
  },
  {
    "id": "galgje-bij-ons-in-nederland",
    "naam": "Galgje: bij ons in Nederland",
    "icoon": "🎯",
    "uitleg": "Raad het woord uit het thema bij ons in Nederland letter voor letter."
  },
  {
    "id": "galgje-met-hints-eten-en-drinken",
    "naam": "Galgje met hints: eten en drinken",
    "icoon": "🔖",
    "uitleg": "Galgje over eten en drinken, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-feest-en-taart",
    "naam": "Galgje met hints: feest en taart",
    "icoon": "🪢",
    "uitleg": "Galgje over feest en taart, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-film-en-televisie",
    "naam": "Galgje met hints: film en televisie",
    "icoon": "🔤",
    "uitleg": "Galgje over film en televisie, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-huis-en-tuin",
    "naam": "Galgje met hints: huis en tuin",
    "icoon": "💡",
    "uitleg": "Galgje over huis en tuin, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-kleuren-en-vormen",
    "naam": "Galgje met hints: kleuren en vormen",
    "icoon": "🔤",
    "uitleg": "Galgje over kleuren en vormen, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-provincies-en-steden",
    "naam": "Galgje met hints: provincies en steden",
    "icoon": "💡",
    "uitleg": "Galgje over provincies en steden, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-weer-en-seizoenen",
    "naam": "Galgje met hints: weer en seizoenen",
    "icoon": "💡",
    "uitleg": "Galgje over weer en seizoenen, met een hint bij elke fout."
  },
  {
    "id": "galgje-met-hints-bij-ons-in-nederland",
    "naam": "Galgje met hints: bij ons in Nederland",
    "icoon": "💡",
    "uitleg": "Galgje over bij ons in Nederland, met een hint bij elke fout."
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
