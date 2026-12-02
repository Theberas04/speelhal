// Dictee -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "dicteespel",
    "naam": "Dicteespel",
    "icoon": "📝",
    "uitleg": "Schrijf het woord over dat kort verschijnt."
  },
  {
    "id": "dictee-autosport",
    "naam": "Dictee: autosport",
    "icoon": "✍️",
    "uitleg": "Schrijf het woord over autosport goed over dat je hoort."
  },
  {
    "id": "dictee-balsporten",
    "naam": "Dictee: balsporten",
    "icoon": "📝",
    "uitleg": "Schrijf het woord over balsporten goed over dat je hoort."
  },
  {
    "id": "dictee-beroepen",
    "naam": "Dictee: beroepen",
    "icoon": "✍️",
    "uitleg": "Schrijf het woord over beroepen goed over dat je hoort."
  },
  {
    "id": "dictee-boerderijdieren",
    "naam": "Dictee: boerderijdieren",
    "icoon": "👂",
    "uitleg": "Schrijf het woord over boerderijdieren goed over dat je hoort."
  },
  {
    "id": "dictee-buitenspelen",
    "naam": "Dictee: buitenspelen",
    "icoon": "👂",
    "uitleg": "Hoor het woord en schrijf het goed over. Gebruik 'Toon het woord' als je het niet hoort."
  },
  {
    "id": "dictee-dieren",
    "naam": "Dictee: dieren",
    "icoon": "✍️",
    "uitleg": "Schrijf het woord over dieren goed over dat je hoort."
  },
  {
    "id": "dictee-feestdagen",
    "naam": "Dictee: feestdagen",
    "icoon": "🎧",
    "uitleg": "Schrijf het woord over feestdagen goed over dat je hoort."
  },
  {
    "id": "dictee-geld",
    "naam": "Dictee: geld",
    "icoon": "🔤",
    "uitleg": "Schrijf het woord over geld goed over dat je hoort."
  },
  {
    "id": "dictee-geschiedenis",
    "naam": "Dictee: geschiedenis",
    "icoon": "🎧",
    "uitleg": "Schrijf het woord over geschiedenis goed over dat je hoort."
  },
  {
    "id": "dictee-gevoelens",
    "naam": "Dictee: gevoelens",
    "icoon": "🎧",
    "uitleg": "Schrijf het woord over gevoelens goed over dat je hoort."
  },
  {
    "id": "dictee-huisdieren",
    "naam": "Dictee: huisdieren",
    "icoon": "🎧",
    "uitleg": "Schrijf het woord over huisdieren goed over dat je hoort."
  },
  {
    "id": "dictee-insecten",
    "naam": "Dictee: insecten",
    "icoon": "📝",
    "uitleg": "Schrijf het woord over insecten goed over dat je hoort."
  },
  {
    "id": "dictee-kleding",
    "naam": "Dictee: kleding",
    "icoon": "👂",
    "uitleg": "Een woord over kleding flitst even voorbij; typ het daarna na."
  },
  {
    "id": "dictee-kunst",
    "naam": "Dictee: kunst",
    "icoon": "🎧",
    "uitleg": "Schrijf het woord over kunst goed over dat je hoort."
  },
  {
    "id": "dictee-landen",
    "naam": "Dictee: landen",
    "icoon": "👂",
    "uitleg": "Schrijf het woord over landen goed over dat je hoort."
  },
  {
    "id": "dictee-muziek",
    "naam": "Dictee: muziek",
    "icoon": "🎵",
    "uitleg": "Schrijf het woord over muziek goed over dat je hoort."
  },
  {
    "id": "dictee-muziekinstrumenten",
    "naam": "Dictee: muziekinstrumenten",
    "icoon": "🎧",
    "uitleg": "Schrijf het woord over muziekinstrumenten goed over dat je hoort."
  },
  {
    "id": "dictee-planten",
    "naam": "Dictee: planten",
    "icoon": "🎧",
    "uitleg": "Schrijf het woord over planten goed over dat je hoort."
  },
  {
    "id": "dictee-reizen",
    "naam": "Dictee: reizen",
    "icoon": "🔤",
    "uitleg": "Schrijf het woord over reizen goed over dat je hoort."
  },
  {
    "id": "dictee-reptielen",
    "naam": "Dictee: reptielen",
    "icoon": "📝",
    "uitleg": "Schrijf het woord over reptielen goed over dat je hoort."
  },
  {
    "id": "dictee-schoolspullen",
    "naam": "Dictee: schoolspullen",
    "icoon": "👂",
    "uitleg": "Schrijf het woord over schoolspullen goed over dat je hoort."
  },
  {
    "id": "dictee-schoolvakken",
    "naam": "Dictee: schoolvakken",
    "icoon": "👂",
    "uitleg": "Schrijf het woord over schoolvakken goed over dat je hoort."
  },
  {
    "id": "dictee-sport",
    "naam": "Dictee: sport",
    "icoon": "📝",
    "uitleg": "Schrijf het woord over sport goed over dat je hoort."
  },
  {
    "id": "dictee-sprookjes",
    "naam": "Dictee: sprookjes",
    "icoon": "🔤",
    "uitleg": "Schrijf het woord over sprookjes goed over dat je hoort."
  },
  {
    "id": "dictee-techniek",
    "naam": "Dictee: techniek",
    "icoon": "🔤",
    "uitleg": "Schrijf het woord over techniek goed over dat je hoort."
  },
  {
    "id": "dictee-vervoer",
    "naam": "Dictee: vervoer",
    "icoon": "✍️",
    "uitleg": "Schrijf het woord over vervoer goed over dat je hoort."
  },
  {
    "id": "dictee-vissen",
    "naam": "Dictee: vissen",
    "icoon": "✍️",
    "uitleg": "Schrijf het woord over vissen goed over dat je hoort."
  },
  {
    "id": "dictee-vogels",
    "naam": "Dictee: vogels",
    "icoon": "✍️",
    "uitleg": "Schrijf het woord over vogels goed over dat je hoort."
  },
  {
    "id": "dictee-watersport",
    "naam": "Dictee: watersport",
    "icoon": "✍️",
    "uitleg": "Schrijf het woord over watersport goed over dat je hoort."
  },
  {
    "id": "dictee-wintersport",
    "naam": "Dictee: wintersport",
    "icoon": "🎧",
    "uitleg": "Schrijf het woord over wintersport goed over dat je hoort."
  },
  {
    "id": "dictee-zeedieren",
    "naam": "Dictee: zeedieren",
    "icoon": "📝",
    "uitleg": "Schrijf het woord over zeedieren goed over dat je hoort."
  },
  {
    "id": "dictee-de-boerderij",
    "naam": "Dictee: de boerderij",
    "icoon": "🎧",
    "uitleg": "Schrijf het woord over de boerderij goed over dat je hoort."
  },
  {
    "id": "dictee-de-herfst",
    "naam": "Dictee: de herfst",
    "icoon": "🔊",
    "uitleg": "Schrijf het woord over de herfst goed over dat je hoort."
  },
  {
    "id": "dictee-de-keuken",
    "naam": "Dictee: de keuken",
    "icoon": "👂",
    "uitleg": "Hoor het woord en schrijf het goed over. Gebruik 'Toon het woord' als je het niet hoort."
  },
  {
    "id": "dictee-de-lente",
    "naam": "Dictee: de lente",
    "icoon": "🎧",
    "uitleg": "Schrijf het woord over de lente goed over dat je hoort."
  },
  {
    "id": "dictee-de-ruimte",
    "naam": "Dictee: de ruimte",
    "icoon": "👂",
    "uitleg": "Hoor het woord en schrijf het goed over. Gebruik 'Toon het woord' als je het niet hoort."
  },
  {
    "id": "dictee-de-winter",
    "naam": "Dictee: de winter",
    "icoon": "🔊",
    "uitleg": "Schrijf het woord over de winter goed over dat je hoort."
  },
  {
    "id": "dictee-de-zomer",
    "naam": "Dictee: de zomer",
    "icoon": "🔊",
    "uitleg": "Schrijf het woord over de zomer goed over dat je hoort."
  },
  {
    "id": "dictee-het-lichaam",
    "naam": "Dictee: het lichaam",
    "icoon": "📝",
    "uitleg": "Schrijf het woord over het lichaam goed over dat je hoort."
  },
  {
    "id": "dictee-wilde-dieren",
    "naam": "Dictee: wilde dieren",
    "icoon": "👂",
    "uitleg": "Schrijf het woord over wilde dieren goed over dat je hoort."
  },
  {
    "id": "dictee-eten-en-drinken",
    "naam": "Dictee: eten en drinken",
    "icoon": "📝",
    "uitleg": "Schrijf het woord over eten en drinken goed over dat je hoort."
  },
  {
    "id": "dictee-feest-en-taart",
    "naam": "Dictee: feest en taart",
    "icoon": "📝",
    "uitleg": "Schrijf het woord over feest en taart goed over dat je hoort."
  },
  {
    "id": "dictee-film-en-televisie",
    "naam": "Dictee: film en televisie",
    "icoon": "🎧",
    "uitleg": "Schrijf het woord over film en televisie goed over dat je hoort."
  },
  {
    "id": "dictee-huis-en-tuin",
    "naam": "Dictee: huis en tuin",
    "icoon": "👂",
    "uitleg": "Schrijf het woord over huis en tuin goed over dat je hoort."
  },
  {
    "id": "dictee-kleuren-en-vormen",
    "naam": "Dictee: kleuren en vormen",
    "icoon": "✍️",
    "uitleg": "Schrijf het woord over kleuren en vormen goed over dat je hoort."
  },
  {
    "id": "dictee-provincies-en-steden",
    "naam": "Dictee: provincies en steden",
    "icoon": "📝",
    "uitleg": "Schrijf het woord over provincies en steden goed over dat je hoort."
  },
  {
    "id": "dictee-weer-en-seizoenen",
    "naam": "Dictee: weer en seizoenen",
    "icoon": "✍️",
    "uitleg": "Schrijf het woord over weer en seizoenen goed over dat je hoort."
  },
  {
    "id": "dictee-bij-ons-in-nederland",
    "naam": "Dictee: bij ons in Nederland",
    "icoon": "📝",
    "uitleg": "Schrijf het woord over bij ons in Nederland goed over dat je hoort."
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
