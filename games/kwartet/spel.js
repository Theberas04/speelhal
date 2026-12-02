// Kwartet -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "kwartet-basis",
    "naam": "Kwartet",
    "icoon": "🎲",
    "uitleg": "Vraag de kaarten bij elkaar."
  },
  {
    "id": "kwartet-autosport",
    "naam": "Kwartet: autosport",
    "icoon": "🏎",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit autosport."
  },
  {
    "id": "kwartet-balsporten",
    "naam": "Kwartet: balsporten",
    "icoon": "🏀",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit balsporten."
  },
  {
    "id": "kwartet-beroepen",
    "naam": "Kwartet: beroepen",
    "icoon": "🎲",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit beroepen."
  },
  {
    "id": "kwartet-boerderijdieren",
    "naam": "Kwartet: boerderijdieren",
    "icoon": "🐄",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit boerderijdieren."
  },
  {
    "id": "kwartet-buitenspelen",
    "naam": "Kwartet: buitenspelen",
    "icoon": "⚽",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit buitenspelen."
  },
  {
    "id": "kwartet-dieren",
    "naam": "Kwartet: dieren",
    "icoon": "🎲",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit dieren."
  },
  {
    "id": "kwartet-feestdagen",
    "naam": "Kwartet: feestdagen",
    "icoon": "🎉",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit feestdagen."
  },
  {
    "id": "kwartet-geld",
    "naam": "Kwartet: geld",
    "icoon": "💶",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit geld."
  },
  {
    "id": "kwartet-geschiedenis",
    "naam": "Kwartet: geschiedenis",
    "icoon": "📜",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit geschiedenis."
  },
  {
    "id": "kwartet-gevoelens",
    "naam": "Kwartet: gevoelens",
    "icoon": "😊",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit gevoelens."
  },
  {
    "id": "kwartet-huisdieren",
    "naam": "Kwartet: huisdieren",
    "icoon": "🐾",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit huisdieren."
  },
  {
    "id": "kwartet-insecten",
    "naam": "Kwartet: insecten",
    "icoon": "🃏",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit insecten."
  },
  {
    "id": "kwartet-kleding",
    "naam": "Kwartet: kleding",
    "icoon": "👕",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit kleding."
  },
  {
    "id": "kwartet-kunst",
    "naam": "Kwartet: kunst",
    "icoon": "🎨",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit kunst."
  },
  {
    "id": "kwartet-landen",
    "naam": "Kwartet: landen",
    "icoon": "🎲",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit landen."
  },
  {
    "id": "kwartet-muziek",
    "naam": "Kwartet: muziek",
    "icoon": "🎲",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit muziek."
  },
  {
    "id": "kwartet-muziekinstrumenten",
    "naam": "Kwartet: muziekinstrumenten",
    "icoon": "🎸",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit muziekinstrumenten."
  },
  {
    "id": "kwartet-planten",
    "naam": "Kwartet: planten",
    "icoon": "🎲",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit planten."
  },
  {
    "id": "kwartet-reizen",
    "naam": "Kwartet: reizen",
    "icoon": "✈️",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit reizen."
  },
  {
    "id": "kwartet-reptielen",
    "naam": "Kwartet: reptielen",
    "icoon": "🃏",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit reptielen."
  },
  {
    "id": "kwartet-schoolspullen",
    "naam": "Kwartet: schoolspullen",
    "icoon": "🏫",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit schoolspullen."
  },
  {
    "id": "kwartet-schoolvakken",
    "naam": "Kwartet: schoolvakken",
    "icoon": "🎒",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit schoolvakken."
  },
  {
    "id": "kwartet-sport",
    "naam": "Kwartet: sport",
    "icoon": "🎲",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit sport."
  },
  {
    "id": "kwartet-sprookjes",
    "naam": "Kwartet: sprookjes",
    "icoon": "🧚",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit sprookjes."
  },
  {
    "id": "kwartet-techniek",
    "naam": "Kwartet: techniek",
    "icoon": "🔧",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit techniek."
  },
  {
    "id": "kwartet-vervoer",
    "naam": "Kwartet: vervoer",
    "icoon": "🎲",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit vervoer."
  },
  {
    "id": "kwartet-vissen",
    "naam": "Kwartet: vissen",
    "icoon": "🃏",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit vissen."
  },
  {
    "id": "kwartet-vogels",
    "naam": "Kwartet: vogels",
    "icoon": "🐦",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit vogels."
  },
  {
    "id": "kwartet-watersport",
    "naam": "Kwartet: watersport",
    "icoon": "🏄",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit watersport."
  },
  {
    "id": "kwartet-wintersport",
    "naam": "Kwartet: wintersport",
    "icoon": "⛷",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit wintersport."
  },
  {
    "id": "kwartet-zeedieren",
    "naam": "Kwartet: zeedieren",
    "icoon": "🃏",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit zeedieren."
  },
  {
    "id": "kwartet-met-thema",
    "naam": "Kwartet met thema",
    "icoon": "🂱",
    "uitleg": "Dieren, landen of beroepen."
  },
  {
    "id": "kwartet-de-boerderij",
    "naam": "Kwartet: de boerderij",
    "icoon": "🚜",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit de boerderij."
  },
  {
    "id": "kwartet-de-herfst",
    "naam": "Kwartet: de herfst",
    "icoon": "🍂",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit de herfst."
  },
  {
    "id": "kwartet-de-keuken",
    "naam": "Kwartet: de keuken",
    "icoon": "🍳",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit de keuken."
  },
  {
    "id": "kwartet-de-lente",
    "naam": "Kwartet: de lente",
    "icoon": "🌷",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit de lente."
  },
  {
    "id": "kwartet-de-ruimte",
    "naam": "Kwartet: de ruimte",
    "icoon": "🚀",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit de ruimte."
  },
  {
    "id": "kwartet-de-winter",
    "naam": "Kwartet: de winter",
    "icoon": "❄️",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit de winter."
  },
  {
    "id": "kwartet-de-zomer",
    "naam": "Kwartet: de zomer",
    "icoon": "☀️",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit de zomer."
  },
  {
    "id": "kwartet-het-lichaam",
    "naam": "Kwartet: het lichaam",
    "icoon": "🎲",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit het lichaam."
  },
  {
    "id": "kwartet-wilde-dieren",
    "naam": "Kwartet: wilde dieren",
    "icoon": "🦁",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit wilde dieren."
  },
  {
    "id": "kwartet-eten-en-drinken",
    "naam": "Kwartet: eten en drinken",
    "icoon": "🎲",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit eten en drinken."
  },
  {
    "id": "kwartet-feest-en-taart",
    "naam": "Kwartet: feest en taart",
    "icoon": "🎉",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit feest en taart."
  },
  {
    "id": "kwartet-film-en-televisie",
    "naam": "Kwartet: film en televisie",
    "icoon": "🎬",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit film en televisie."
  },
  {
    "id": "kwartet-huis-en-tuin",
    "naam": "Kwartet: huis en tuin",
    "icoon": "🏡",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit huis en tuin."
  },
  {
    "id": "kwartet-kleuren-en-vormen",
    "naam": "Kwartet: kleuren en vormen",
    "icoon": "🔷",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit kleuren en vormen."
  },
  {
    "id": "kwartet-provincies-en-steden",
    "naam": "Kwartet: provincies en steden",
    "icoon": "🗺️",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit provincies en steden."
  },
  {
    "id": "kwartet-weer-en-seizoenen",
    "naam": "Kwartet: weer en seizoenen",
    "icoon": "🌦️",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit weer en seizoenen."
  },
  {
    "id": "kwartet-bij-ons-in-nederland",
    "naam": "Kwartet: bij ons in Nederland",
    "icoon": "🇳🇱",
    "uitleg": "Verzamel de vier kaarten van elk onderwerp uit bij ons in Nederland."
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
