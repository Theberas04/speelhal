// Woordzoeker met geheimen -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "woordzoeker-met-geheimen-autosport",
    "naam": "Woordzoeker met geheimen: autosport",
    "icoon": "🔑",
    "uitleg": "Woordzoeker over autosport waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-balsporten",
    "naam": "Woordzoeker met geheimen: balsporten",
    "icoon": "🔑",
    "uitleg": "Woordzoeker over balsporten waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-beroepen",
    "naam": "Woordzoeker met geheimen: beroepen",
    "icoon": "🔤",
    "uitleg": "Woordzoeker over beroepen waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-boerderijdieren",
    "naam": "Woordzoeker met geheimen: boerderijdieren",
    "icoon": "🕵",
    "uitleg": "Woordzoeker over boerderijdieren waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-buitenspelen",
    "naam": "Woordzoeker met geheimen: buitenspelen",
    "icoon": "🔑",
    "uitleg": "Zoek de woorden; elk gevonden woord onthult een letter van een geheim woord."
  },
  {
    "id": "woordzoeker-met-geheimen-dieren",
    "naam": "Woordzoeker met geheimen: dieren",
    "icoon": "🔤",
    "uitleg": "Woordzoeker over dieren waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-feestdagen",
    "naam": "Woordzoeker met geheimen: feestdagen",
    "icoon": "🔍",
    "uitleg": "Woordzoeker over feestdagen waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-geld",
    "naam": "Woordzoeker met geheimen: geld",
    "icoon": "🔍",
    "uitleg": "Woordzoeker over geld waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-geschiedenis",
    "naam": "Woordzoeker met geheimen: geschiedenis",
    "icoon": "🕵️",
    "uitleg": "Woordzoeker over geschiedenis waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-gevoelens",
    "naam": "Woordzoeker met geheimen: gevoelens",
    "icoon": "🔎",
    "uitleg": "Woordzoeker over gevoelens waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-huisdieren",
    "naam": "Woordzoeker met geheimen: huisdieren",
    "icoon": "🗝️",
    "uitleg": "Woordzoeker over huisdieren waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-insecten",
    "naam": "Woordzoeker met geheimen: insecten",
    "icoon": "🔤",
    "uitleg": "Woordzoeker over insecten waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-kleding",
    "naam": "Woordzoeker met geheimen: kleding",
    "icoon": "🔍",
    "uitleg": "Woordzoeker over kleding waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-kunst",
    "naam": "Woordzoeker met geheimen: kunst",
    "icoon": "🔎",
    "uitleg": "Woordzoeker over kunst waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-landen",
    "naam": "Woordzoeker met geheimen: landen",
    "icoon": "🔍",
    "uitleg": "Woordzoeker over landen waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-muziek",
    "naam": "Woordzoeker met geheimen: muziek",
    "icoon": "🔎",
    "uitleg": "Woordzoeker over muziek waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-muziekinstrumenten",
    "naam": "Woordzoeker met geheimen: muziekinstrumenten",
    "icoon": "🔍",
    "uitleg": "Woordzoeker over muziekinstrumenten waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-planten",
    "naam": "Woordzoeker met geheimen: planten",
    "icoon": "🔍",
    "uitleg": "Woordzoeker over planten waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-reizen",
    "naam": "Woordzoeker met geheimen: reizen",
    "icoon": "🔤",
    "uitleg": "Woordzoeker over reizen waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-reptielen",
    "naam": "Woordzoeker met geheimen: reptielen",
    "icoon": "🕵️",
    "uitleg": "Woordzoeker over reptielen waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-schoolspullen",
    "naam": "Woordzoeker met geheimen: schoolspullen",
    "icoon": "🔑",
    "uitleg": "Woordzoeker over schoolspullen waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-schoolvakken",
    "naam": "Woordzoeker met geheimen: schoolvakken",
    "icoon": "🔑",
    "uitleg": "Woordzoeker over schoolvakken waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-sport",
    "naam": "Woordzoeker met geheimen: sport",
    "icoon": "🔍",
    "uitleg": "Woordzoeker over sport waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-sprookjes",
    "naam": "Woordzoeker met geheimen: sprookjes",
    "icoon": "🔤",
    "uitleg": "Woordzoeker over sprookjes waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-techniek",
    "naam": "Woordzoeker met geheimen: techniek",
    "icoon": "🔍",
    "uitleg": "Woordzoeker over techniek waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-vervoer",
    "naam": "Woordzoeker met geheimen: vervoer",
    "icoon": "🔎",
    "uitleg": "Woordzoeker over vervoer waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-vissen",
    "naam": "Woordzoeker met geheimen: vissen",
    "icoon": "🔤",
    "uitleg": "Woordzoeker over vissen waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-vogels",
    "naam": "Woordzoeker met geheimen: vogels",
    "icoon": "🕵",
    "uitleg": "Woordzoeker over vogels waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-watersport",
    "naam": "Woordzoeker met geheimen: watersport",
    "icoon": "🔑",
    "uitleg": "Woordzoeker over watersport waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-wintersport",
    "naam": "Woordzoeker met geheimen: wintersport",
    "icoon": "🔍",
    "uitleg": "Woordzoeker over wintersport waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-zeedieren",
    "naam": "Woordzoeker met geheimen: zeedieren",
    "icoon": "🕵️",
    "uitleg": "Woordzoeker over zeedieren waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-de-boerderij",
    "naam": "Woordzoeker met geheimen: de boerderij",
    "icoon": "🕵️",
    "uitleg": "Woordzoeker over de boerderij waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-de-herfst",
    "naam": "Woordzoeker met geheimen: de herfst",
    "icoon": "🗝️",
    "uitleg": "Woordzoeker over de herfst waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-de-keuken",
    "naam": "Woordzoeker met geheimen: de keuken",
    "icoon": "🔑",
    "uitleg": "Woordzoeker over de keuken waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-de-lente",
    "naam": "Woordzoeker met geheimen: de lente",
    "icoon": "🗝️",
    "uitleg": "Woordzoeker over de lente waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-de-ruimte",
    "naam": "Woordzoeker met geheimen: de ruimte",
    "icoon": "🔑",
    "uitleg": "Zoek de woorden; elk gevonden woord onthult een letter van een geheim woord."
  },
  {
    "id": "woordzoeker-met-geheimen-de-winter",
    "naam": "Woordzoeker met geheimen: de winter",
    "icoon": "🗝️",
    "uitleg": "Woordzoeker over de winter waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-de-zomer",
    "naam": "Woordzoeker met geheimen: de zomer",
    "icoon": "🔍",
    "uitleg": "Woordzoeker over de zomer waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-het-lichaam",
    "naam": "Woordzoeker met geheimen: het lichaam",
    "icoon": "🔎",
    "uitleg": "Woordzoeker over het lichaam waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-wilde-dieren",
    "naam": "Woordzoeker met geheimen: wilde dieren",
    "icoon": "🕵",
    "uitleg": "Woordzoeker over wilde dieren waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-eten-en-drinken",
    "naam": "Woordzoeker met geheimen: eten en drinken",
    "icoon": "🍎",
    "uitleg": "Woordzoeker over eten en drinken waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-feest-en-taart",
    "naam": "Woordzoeker met geheimen: feest en taart",
    "icoon": "🔍",
    "uitleg": "Woordzoeker over feest en taart waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-film-en-televisie",
    "naam": "Woordzoeker met geheimen: film en televisie",
    "icoon": "🔤",
    "uitleg": "Woordzoeker over film en televisie waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-huis-en-tuin",
    "naam": "Woordzoeker met geheimen: huis en tuin",
    "icoon": "🔑",
    "uitleg": "Woordzoeker over huis en tuin waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-kleuren-en-vormen",
    "naam": "Woordzoeker met geheimen: kleuren en vormen",
    "icoon": "🔍",
    "uitleg": "Woordzoeker over kleuren en vormen waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-provincies-en-steden",
    "naam": "Woordzoeker met geheimen: provincies en steden",
    "icoon": "🔑",
    "uitleg": "Woordzoeker over provincies en steden waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-weer-en-seizoenen",
    "naam": "Woordzoeker met geheimen: weer en seizoenen",
    "icoon": "🔐",
    "uitleg": "Woordzoeker over weer en seizoenen waarbij je na elk gevonden woord een letter verdient."
  },
  {
    "id": "woordzoeker-met-geheimen-bij-ons-in-nederland",
    "naam": "Woordzoeker met geheimen: bij ons in Nederland",
    "icoon": "🔑",
    "uitleg": "Woordzoeker over bij ons in Nederland waarbij je na elk gevonden woord een letter verdient."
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
