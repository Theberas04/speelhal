// Woordentrap -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "woordentrap-autosport",
    "naam": "Woordentrap: autosport",
    "icoon": "🧜",
    "uitleg": "Maak woorden uit autosport die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-balsporten",
    "naam": "Woordentrap: balsporten",
    "icoon": "🪜",
    "uitleg": "Maak woorden uit balsporten die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-beroepen",
    "naam": "Woordentrap: beroepen",
    "icoon": "🪜",
    "uitleg": "Maak woorden uit beroepen die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-boerderijdieren",
    "naam": "Woordentrap: boerderijdieren",
    "icoon": "📶",
    "uitleg": "Maak woorden uit boerderijdieren die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-buitenspelen",
    "naam": "Woordentrap: buitenspelen",
    "icoon": "🪜",
    "uitleg": "Maak woorden uit buitenspelen die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-dieren",
    "naam": "Woordentrap: dieren",
    "icoon": "🐾",
    "uitleg": "Maak woorden uit dieren die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-feestdagen",
    "naam": "Woordentrap: feestdagen",
    "icoon": "🔤",
    "uitleg": "Maak woorden uit feestdagen die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-geld",
    "naam": "Woordentrap: geld",
    "icoon": "🔤",
    "uitleg": "Maak woorden uit geld die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-geschiedenis",
    "naam": "Woordentrap: geschiedenis",
    "icoon": "🪣",
    "uitleg": "Maak woorden uit geschiedenis die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-gevoelens",
    "naam": "Woordentrap: gevoelens",
    "icoon": "🪜",
    "uitleg": "Maak woorden uit gevoelens die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-huisdieren",
    "naam": "Woordentrap: huisdieren",
    "icoon": "🪜",
    "uitleg": "Maak woorden uit huisdieren die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-insecten",
    "naam": "Woordentrap: insecten",
    "icoon": "🪶",
    "uitleg": "Maak woorden uit insecten die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-kleding",
    "naam": "Woordentrap: kleding",
    "icoon": "🪜",
    "uitleg": "Maak kledingwoorden die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-kunst",
    "naam": "Woordentrap: kunst",
    "icoon": "🧺",
    "uitleg": "Maak woorden uit kunst die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-landen",
    "naam": "Woordentrap: landen",
    "icoon": "🔤",
    "uitleg": "Maak woorden uit landen die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-muziek",
    "naam": "Woordentrap: muziek",
    "icoon": "🎵",
    "uitleg": "Maak woorden uit muziek die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-muziekinstrumenten",
    "naam": "Woordentrap: muziekinstrumenten",
    "icoon": "🪜",
    "uitleg": "Maak woorden uit muziekinstrumenten die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-planten",
    "naam": "Woordentrap: planten",
    "icoon": "🪜",
    "uitleg": "Maak woorden uit planten die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-reizen",
    "naam": "Woordentrap: reizen",
    "icoon": "🔤",
    "uitleg": "Maak woorden uit reizen die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-reptielen",
    "naam": "Woordentrap: reptielen",
    "icoon": "🪶",
    "uitleg": "Maak woorden uit reptielen die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-schoolspullen",
    "naam": "Woordentrap: schoolspullen",
    "icoon": "🪜",
    "uitleg": "Maak woorden uit schoolspullen die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-schoolvakken",
    "naam": "Woordentrap: schoolvakken",
    "icoon": "🪜",
    "uitleg": "Maak woorden uit schoolvakken die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-sport",
    "naam": "Woordentrap: sport",
    "icoon": "🪜",
    "uitleg": "Maak woorden uit sport die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-sprookjes",
    "naam": "Woordentrap: sprookjes",
    "icoon": "🔤",
    "uitleg": "Maak woorden uit sprookjes die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-techniek",
    "naam": "Woordentrap: techniek",
    "icoon": "🔤",
    "uitleg": "Maak woorden uit techniek die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-vervoer",
    "naam": "Woordentrap: vervoer",
    "icoon": "🚌",
    "uitleg": "Maak woorden uit vervoer die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-vissen",
    "naam": "Woordentrap: vissen",
    "icoon": "🐾",
    "uitleg": "Maak woorden uit vissen die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-vogels",
    "naam": "Woordentrap: vogels",
    "icoon": "🐾",
    "uitleg": "Maak woorden uit vogels die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-watersport",
    "naam": "Woordentrap: watersport",
    "icoon": "🧜",
    "uitleg": "Maak woorden uit watersport die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-wintersport",
    "naam": "Woordentrap: wintersport",
    "icoon": "🧜",
    "uitleg": "Maak woorden uit wintersport die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-de-boerderij",
    "naam": "Woordentrap: de boerderij",
    "icoon": "🧺",
    "uitleg": "Maak woorden uit de boerderij die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-de-herfst",
    "naam": "Woordentrap: de herfst",
    "icoon": "🪜",
    "uitleg": "Maak woorden uit de herfst die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-de-keuken",
    "naam": "Woordentrap: de keuken",
    "icoon": "🪜",
    "uitleg": "Maak woorden uit het thema die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-de-lente",
    "naam": "Woordentrap: de lente",
    "icoon": "🪜",
    "uitleg": "Maak woorden uit de lente die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-de-ruimte",
    "naam": "Woordentrap: de ruimte",
    "icoon": "🪜",
    "uitleg": "Maak woorden uit het thema die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-de-winter",
    "naam": "Woordentrap: de winter",
    "icoon": "🪜",
    "uitleg": "Maak woorden uit de winter die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-de-zomer",
    "naam": "Woordentrap: de zomer",
    "icoon": "🪜",
    "uitleg": "Maak woorden uit de zomer die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-het-lichaam",
    "naam": "Woordentrap: het lichaam",
    "icoon": "🪜",
    "uitleg": "Maak woorden uit het lichaam die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-wilde-dieren",
    "naam": "Woordentrap: wilde dieren",
    "icoon": "📶",
    "uitleg": "Maak woorden uit wilde dieren die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-eten-en-drinken",
    "naam": "Woordentrap: eten en drinken",
    "icoon": "🪜",
    "uitleg": "Maak woorden uit eten en drinken die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-feest-en-taart",
    "naam": "Woordentrap: feest en taart",
    "icoon": "🪜",
    "uitleg": "Maak woorden uit feest en taart die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-film-en-televisie",
    "naam": "Woordentrap: film en televisie",
    "icoon": "🪣",
    "uitleg": "Maak woorden uit film en televisie die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-huis-en-tuin",
    "naam": "Woordentrap: huis en tuin",
    "icoon": "🪜",
    "uitleg": "Maak woorden uit huis en tuin die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-kleuren-en-vormen",
    "naam": "Woordentrap: kleuren en vormen",
    "icoon": "🪜",
    "uitleg": "Maak woorden uit kleuren en vormen die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-provincies-en-steden",
    "naam": "Woordentrap: provincies en steden",
    "icoon": "🪜",
    "uitleg": "Maak woorden uit provincies en steden die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-weer-en-seizoenen",
    "naam": "Woordentrap: weer en seizoenen",
    "icoon": "🔜",
    "uitleg": "Maak woorden uit weer en seizoenen die steeds een letter langer worden."
  },
  {
    "id": "woordentrap-bij-ons-in-nederland",
    "naam": "Woordentrap: bij ons in Nederland",
    "icoon": "🪜",
    "uitleg": "Maak woorden uit bij ons in Nederland die steeds een letter langer worden."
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
