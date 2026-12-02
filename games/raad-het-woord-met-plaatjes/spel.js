// Raad het woord met plaatjes -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "raad-het-woord-met-plaatjes-autosport",
    "naam": "Raad het woord met plaatjes: autosport",
    "icoon": "🖼️",
    "uitleg": "Raad het woord uit autosport aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-balsporten",
    "naam": "Raad het woord met plaatjes: balsporten",
    "icoon": "🖼️",
    "uitleg": "Raad het woord uit balsporten aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-beroepen",
    "naam": "Raad het woord met plaatjes: beroepen",
    "icoon": "🖼️",
    "uitleg": "Raad het woord uit beroepen aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-boerderijdieren",
    "naam": "Raad het woord met plaatjes: boerderijdieren",
    "icoon": "🖼",
    "uitleg": "Raad het woord uit boerderijdieren aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-buitenspelen",
    "naam": "Raad het woord met plaatjes: buitenspelen",
    "icoon": "🖼️",
    "uitleg": "Raad het woord uit buitenspelen aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-dieren",
    "naam": "Raad het woord met plaatjes: dieren",
    "icoon": "✏️",
    "uitleg": "Raad het woord uit dieren aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-feestdagen",
    "naam": "Raad het woord met plaatjes: feestdagen",
    "icoon": "🔤",
    "uitleg": "Raad het woord uit feestdagen aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-geld",
    "naam": "Raad het woord met plaatjes: geld",
    "icoon": "🔤",
    "uitleg": "Raad het woord uit geld aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-geschiedenis",
    "naam": "Raad het woord met plaatjes: geschiedenis",
    "icoon": "🖼️",
    "uitleg": "Raad het woord uit geschiedenis aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-gevoelens",
    "naam": "Raad het woord met plaatjes: gevoelens",
    "icoon": "🖼",
    "uitleg": "Raad het woord uit gevoelens aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-huisdieren",
    "naam": "Raad het woord met plaatjes: huisdieren",
    "icoon": "🖼",
    "uitleg": "Raad het woord uit huisdieren aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-insecten",
    "naam": "Raad het woord met plaatjes: insecten",
    "icoon": "🖼️",
    "uitleg": "Raad het woord uit insecten aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-kleding",
    "naam": "Raad het woord met plaatjes: kleding",
    "icoon": "🖼️",
    "uitleg": "Raad het kledingstuk aan de hand van de tekening."
  },
  {
    "id": "raad-het-woord-met-plaatjes-kunst",
    "naam": "Raad het woord met plaatjes: kunst",
    "icoon": "🖼️",
    "uitleg": "Raad het woord uit kunst aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-landen",
    "naam": "Raad het woord met plaatjes: landen",
    "icoon": "🔤",
    "uitleg": "Raad het woord uit landen aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-muziek",
    "naam": "Raad het woord met plaatjes: muziek",
    "icoon": "🎸",
    "uitleg": "Raad het woord uit muziek aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-muziekinstrumenten",
    "naam": "Raad het woord met plaatjes: muziekinstrumenten",
    "icoon": "🖼️",
    "uitleg": "Raad het woord uit muziekinstrumenten aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-planten",
    "naam": "Raad het woord met plaatjes: planten",
    "icoon": "🖼️",
    "uitleg": "Raad het woord uit planten aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-reizen",
    "naam": "Raad het woord met plaatjes: reizen",
    "icoon": "🔤",
    "uitleg": "Raad het woord uit reizen aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-reptielen",
    "naam": "Raad het woord met plaatjes: reptielen",
    "icoon": "🖼️",
    "uitleg": "Raad het woord uit reptielen aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-schoolspullen",
    "naam": "Raad het woord met plaatjes: schoolspullen",
    "icoon": "🖼",
    "uitleg": "Raad het woord uit schoolspullen aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-schoolvakken",
    "naam": "Raad het woord met plaatjes: schoolvakken",
    "icoon": "🖼",
    "uitleg": "Raad het woord uit schoolvakken aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-sport",
    "naam": "Raad het woord met plaatjes: sport",
    "icoon": "🖼️",
    "uitleg": "Raad het woord uit sport aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-sprookjes",
    "naam": "Raad het woord met plaatjes: sprookjes",
    "icoon": "🔤",
    "uitleg": "Raad het woord uit sprookjes aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-techniek",
    "naam": "Raad het woord met plaatjes: techniek",
    "icoon": "🔤",
    "uitleg": "Raad het woord uit techniek aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-vervoer",
    "naam": "Raad het woord met plaatjes: vervoer",
    "icoon": "🚗",
    "uitleg": "Raad het woord uit vervoer aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-vissen",
    "naam": "Raad het woord met plaatjes: vissen",
    "icoon": "✏️",
    "uitleg": "Raad het woord uit vissen aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-vogels",
    "naam": "Raad het woord met plaatjes: vogels",
    "icoon": "✏️",
    "uitleg": "Raad het woord uit vogels aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-watersport",
    "naam": "Raad het woord met plaatjes: watersport",
    "icoon": "🖼️",
    "uitleg": "Raad het woord uit watersport aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-wintersport",
    "naam": "Raad het woord met plaatjes: wintersport",
    "icoon": "🖼️",
    "uitleg": "Raad het woord uit wintersport aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-de-boerderij",
    "naam": "Raad het woord met plaatjes: de boerderij",
    "icoon": "🖼️",
    "uitleg": "Raad het woord uit de boerderij aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-de-herfst",
    "naam": "Raad het woord met plaatjes: de herfst",
    "icoon": "🖼️",
    "uitleg": "Raad het woord uit de herfst aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-de-keuken",
    "naam": "Raad het woord met plaatjes: de keuken",
    "icoon": "🖼",
    "uitleg": "Kijk naar de tekening en maak het juiste woord."
  },
  {
    "id": "raad-het-woord-met-plaatjes-de-lente",
    "naam": "Raad het woord met plaatjes: de lente",
    "icoon": "🖼️",
    "uitleg": "Raad het woord uit de lente aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-de-ruimte",
    "naam": "Raad het woord met plaatjes: de ruimte",
    "icoon": "🖼",
    "uitleg": "Kijk naar de tekening en maak het juiste woord."
  },
  {
    "id": "raad-het-woord-met-plaatjes-de-winter",
    "naam": "Raad het woord met plaatjes: de winter",
    "icoon": "🖼️",
    "uitleg": "Raad het woord uit de winter aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-de-zomer",
    "naam": "Raad het woord met plaatjes: de zomer",
    "icoon": "🖼️",
    "uitleg": "Raad het woord uit de zomer aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-het-lichaam",
    "naam": "Raad het woord met plaatjes: het lichaam",
    "icoon": "🖼️",
    "uitleg": "Raad het woord uit het lichaam aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-wilde-dieren",
    "naam": "Raad het woord met plaatjes: wilde dieren",
    "icoon": "🖼",
    "uitleg": "Raad het woord uit wilde dieren aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-eten-en-drinken",
    "naam": "Raad het woord met plaatjes: eten en drinken",
    "icoon": "🍴",
    "uitleg": "Raad het woord uit eten en drinken aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-feest-en-taart",
    "naam": "Raad het woord met plaatjes: feest en taart",
    "icoon": "🖼️",
    "uitleg": "Raad het woord uit feest en taart aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-film-en-televisie",
    "naam": "Raad het woord met plaatjes: film en televisie",
    "icoon": "🖼️",
    "uitleg": "Raad het woord uit film en televisie aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-huis-en-tuin",
    "naam": "Raad het woord met plaatjes: huis en tuin",
    "icoon": "🖌",
    "uitleg": "Raad het woord uit huis en tuin aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-kleuren-en-vormen",
    "naam": "Raad het woord met plaatjes: kleuren en vormen",
    "icoon": "🖼️",
    "uitleg": "Raad het woord uit kleuren en vormen aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-provincies-en-steden",
    "naam": "Raad het woord met plaatjes: provincies en steden",
    "icoon": "🖼",
    "uitleg": "Raad het woord uit provincies en steden aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-weer-en-seizoenen",
    "naam": "Raad het woord met plaatjes: weer en seizoenen",
    "icoon": "🖼️",
    "uitleg": "Raad het woord uit weer en seizoenen aan de hand van tekeningen."
  },
  {
    "id": "raad-het-woord-met-plaatjes-bij-ons-in-nederland",
    "naam": "Raad het woord met plaatjes: bij ons in Nederland",
    "icoon": "🖼",
    "uitleg": "Raad het woord uit bij ons in Nederland aan de hand van tekeningen."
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
