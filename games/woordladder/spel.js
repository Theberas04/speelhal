// Woordladder -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "woordladder-autosport",
    "naam": "Woordladder: autosport",
    "icoon": "🧜",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit autosport bij het andere."
  },
  {
    "id": "woordladder-beroepen",
    "naam": "Woordladder: beroepen",
    "icoon": "🪜",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit beroepen bij het andere."
  },
  {
    "id": "woordladder-boerderijdieren",
    "naam": "Woordladder: boerderijdieren",
    "icoon": "🪜",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit boerderijdieren bij het andere."
  },
  {
    "id": "woordladder-buitenspelen",
    "naam": "Woordladder: buitenspelen",
    "icoon": "🪜",
    "uitleg": "Verander telkens een letter en kom van het ene woord bij het andere."
  },
  {
    "id": "woordladder-dieren",
    "naam": "Woordladder: dieren",
    "icoon": "🔤",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit dieren bij het andere."
  },
  {
    "id": "woordladder-feestdagen",
    "naam": "Woordladder: feestdagen",
    "icoon": "🪜",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit feestdagen bij het andere."
  },
  {
    "id": "woordladder-geld",
    "naam": "Woordladder: geld",
    "icoon": "🔤",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit geld bij het andere."
  },
  {
    "id": "woordladder-geschiedenis",
    "naam": "Woordladder: geschiedenis",
    "icoon": "📶",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit geschiedenis bij het andere."
  },
  {
    "id": "woordladder-gevoelens",
    "naam": "Woordladder: gevoelens",
    "icoon": "🧺",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit gevoelens bij het andere."
  },
  {
    "id": "woordladder-huisdieren",
    "naam": "Woordladder: huisdieren",
    "icoon": "🪜",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit huisdieren bij het andere."
  },
  {
    "id": "woordladder-insecten",
    "naam": "Woordladder: insecten",
    "icoon": "🔤",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit insecten bij het andere."
  },
  {
    "id": "woordladder-kleding",
    "naam": "Woordladder: kleding",
    "icoon": "🪜",
    "uitleg": "Verander steeds een letter en kom van DAS bij SOK."
  },
  {
    "id": "woordladder-kunst",
    "naam": "Woordladder: kunst",
    "icoon": "🧺",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit kunst bij het andere."
  },
  {
    "id": "woordladder-landen",
    "naam": "Woordladder: landen",
    "icoon": "🪜",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit landen bij het andere."
  },
  {
    "id": "woordladder-muziek",
    "naam": "Woordladder: muziek",
    "icoon": "🪜",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit muziek bij het andere."
  },
  {
    "id": "woordladder-planten",
    "naam": "Woordladder: planten",
    "icoon": "🧩",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit planten bij het andere."
  },
  {
    "id": "woordladder-reizen",
    "naam": "Woordladder: reizen",
    "icoon": "🔤",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit reizen bij het andere."
  },
  {
    "id": "woordladder-reptielen",
    "naam": "Woordladder: reptielen",
    "icoon": "🪜",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit reptielen bij het andere."
  },
  {
    "id": "woordladder-schoolspullen",
    "naam": "Woordladder: schoolspullen",
    "icoon": "🪜",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit schoolspullen bij het andere."
  },
  {
    "id": "woordladder-schoolvakken",
    "naam": "Woordladder: schoolvakken",
    "icoon": "🪜",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit schoolvakken bij het andere."
  },
  {
    "id": "woordladder-sport",
    "naam": "Woordladder: sport",
    "icoon": "🪜",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit sport bij het andere."
  },
  {
    "id": "woordladder-techniek",
    "naam": "Woordladder: techniek",
    "icoon": "🔤",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit techniek bij het andere."
  },
  {
    "id": "woordladder-vervoer",
    "naam": "Woordladder: vervoer",
    "icoon": "🪜",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit vervoer bij het andere."
  },
  {
    "id": "woordladder-vissen",
    "naam": "Woordladder: vissen",
    "icoon": "🔤",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit vissen bij het andere."
  },
  {
    "id": "woordladder-vogels",
    "naam": "Woordladder: vogels",
    "icoon": "🔤",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit vogels bij het andere."
  },
  {
    "id": "woordladder-watersport",
    "naam": "Woordladder: watersport",
    "icoon": "🧜",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit watersport bij het andere."
  },
  {
    "id": "woordladder-wintersport",
    "naam": "Woordladder: wintersport",
    "icoon": "🔠",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit wintersport bij het andere."
  },
  {
    "id": "woordladder-zeedieren",
    "naam": "Woordladder: zeedieren",
    "icoon": "🪜",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit zeedieren bij het andere."
  },
  {
    "id": "woordladder-de-boerderij",
    "naam": "Woordladder: de boerderij",
    "icoon": "📶",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit de boerderij bij het andere."
  },
  {
    "id": "woordladder-de-herfst",
    "naam": "Woordladder: de herfst",
    "icoon": "🪜",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit de herfst bij het andere."
  },
  {
    "id": "woordladder-de-keuken",
    "naam": "Woordladder: de keuken",
    "icoon": "🪜",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit de keuken bij het andere."
  },
  {
    "id": "woordladder-de-lente",
    "naam": "Woordladder: de lente",
    "icoon": "🪜",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit de lente bij het andere."
  },
  {
    "id": "woordladder-de-ruimte",
    "naam": "Woordladder: de ruimte",
    "icoon": "🪜",
    "uitleg": "Verander telkens een letter en kom van het ene woord bij het andere."
  },
  {
    "id": "woordladder-de-winter",
    "naam": "Woordladder: de winter",
    "icoon": "🪜",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit de winter bij het andere."
  },
  {
    "id": "woordladder-het-lichaam",
    "naam": "Woordladder: het lichaam",
    "icoon": "🪜",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit het lichaam bij het andere."
  },
  {
    "id": "woordladder-wilde-dieren",
    "naam": "Woordladder: wilde dieren",
    "icoon": "🪜",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit wilde dieren bij het andere."
  },
  {
    "id": "woordladder-eten-en-drinken",
    "naam": "Woordladder: eten en drinken",
    "icoon": "🪜",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit eten en drinken bij het andere."
  },
  {
    "id": "woordladder-film-en-televisie",
    "naam": "Woordladder: film en televisie",
    "icoon": "📶",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit film en televisie bij het andere."
  },
  {
    "id": "woordladder-huis-en-tuin",
    "naam": "Woordladder: huis en tuin",
    "icoon": "🪜",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit huis en tuin bij het andere."
  },
  {
    "id": "woordladder-kleuren-en-vormen",
    "naam": "Woordladder: kleuren en vormen",
    "icoon": "🔜",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit kleuren en vormen bij het andere."
  },
  {
    "id": "woordladder-provincies-en-steden",
    "naam": "Woordladder: provincies en steden",
    "icoon": "🪜",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit provincies en steden bij het andere."
  },
  {
    "id": "woordladder-weer-en-seizoenen",
    "naam": "Woordladder: weer en seizoenen",
    "icoon": "🪜",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit weer en seizoenen bij het andere."
  },
  {
    "id": "woordladder-bij-ons-in-nederland",
    "naam": "Woordladder: bij ons in Nederland",
    "icoon": "🪜",
    "uitleg": "Verander steeds een letter en kom van het ene woord uit bij ons in Nederland bij het andere."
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
