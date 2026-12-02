// Woorden aanvullen -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "woorden-aanvullen-autosport",
    "naam": "Woorden aanvullen: autosport",
    "icoon": "🧩",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit autosport."
  },
  {
    "id": "woorden-aanvullen-balsporten",
    "naam": "Woorden aanvullen: balsporten",
    "icoon": "✏️",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit balsporten."
  },
  {
    "id": "woorden-aanvullen-beroepen",
    "naam": "Woorden aanvullen: beroepen",
    "icoon": "🧩",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit beroepen."
  },
  {
    "id": "woorden-aanvullen-boerderijdieren",
    "naam": "Woorden aanvullen: boerderijdieren",
    "icoon": "🧩",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit boerderijdieren."
  },
  {
    "id": "woorden-aanvullen-buitenspelen",
    "naam": "Woorden aanvullen: buitenspelen",
    "icoon": "✏️",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit buitenspelen."
  },
  {
    "id": "woorden-aanvullen-dieren",
    "naam": "Woorden aanvullen: dieren",
    "icoon": "🐾",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit dieren."
  },
  {
    "id": "woorden-aanvullen-feestdagen",
    "naam": "Woorden aanvullen: feestdagen",
    "icoon": "🔤",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit feestdagen."
  },
  {
    "id": "woorden-aanvullen-geld",
    "naam": "Woorden aanvullen: geld",
    "icoon": "🔤",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit geld."
  },
  {
    "id": "woorden-aanvullen-geschiedenis",
    "naam": "Woorden aanvullen: geschiedenis",
    "icoon": "✳️",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit geschiedenis."
  },
  {
    "id": "woorden-aanvullen-gevoelens",
    "naam": "Woorden aanvullen: gevoelens",
    "icoon": "✏️",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit gevoelens."
  },
  {
    "id": "woorden-aanvullen-huisdieren",
    "naam": "Woorden aanvullen: huisdieren",
    "icoon": "✏️",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit huisdieren."
  },
  {
    "id": "woorden-aanvullen-insecten",
    "naam": "Woorden aanvullen: insecten",
    "icoon": "🔡",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit insecten."
  },
  {
    "id": "woorden-aanvullen-kleding",
    "naam": "Woorden aanvullen: kleding",
    "icoon": "🧩",
    "uitleg": "Vul de ontbrekende letters aan in een kledingwoord."
  },
  {
    "id": "woorden-aanvullen-kunst",
    "naam": "Woorden aanvullen: kunst",
    "icoon": "✏️",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit kunst."
  },
  {
    "id": "woorden-aanvullen-landen",
    "naam": "Woorden aanvullen: landen",
    "icoon": "🔤",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit landen."
  },
  {
    "id": "woorden-aanvullen-muziek",
    "naam": "Woorden aanvullen: muziek",
    "icoon": "🎵",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit muziek."
  },
  {
    "id": "woorden-aanvullen-muziekinstrumenten",
    "naam": "Woorden aanvullen: muziekinstrumenten",
    "icoon": "✏️",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit muziekinstrumenten."
  },
  {
    "id": "woorden-aanvullen-planten",
    "naam": "Woorden aanvullen: planten",
    "icoon": "🔡",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit planten."
  },
  {
    "id": "woorden-aanvullen-reizen",
    "naam": "Woorden aanvullen: reizen",
    "icoon": "🔤",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit reizen."
  },
  {
    "id": "woorden-aanvullen-reptielen",
    "naam": "Woorden aanvullen: reptielen",
    "icoon": "🔡",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit reptielen."
  },
  {
    "id": "woorden-aanvullen-schoolspullen",
    "naam": "Woorden aanvullen: schoolspullen",
    "icoon": "✏",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit schoolspullen."
  },
  {
    "id": "woorden-aanvullen-schoolvakken",
    "naam": "Woorden aanvullen: schoolvakken",
    "icoon": "✏",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit schoolvakken."
  },
  {
    "id": "woorden-aanvullen-sport",
    "naam": "Woorden aanvullen: sport",
    "icoon": "✏️",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit sport."
  },
  {
    "id": "woorden-aanvullen-sprookjes",
    "naam": "Woorden aanvullen: sprookjes",
    "icoon": "🔤",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit sprookjes."
  },
  {
    "id": "woorden-aanvullen-techniek",
    "naam": "Woorden aanvullen: techniek",
    "icoon": "🔤",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit techniek."
  },
  {
    "id": "woorden-aanvullen-vervoer",
    "naam": "Woorden aanvullen: vervoer",
    "icoon": "✏️",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit vervoer."
  },
  {
    "id": "woorden-aanvullen-vissen",
    "naam": "Woorden aanvullen: vissen",
    "icoon": "🐾",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit vissen."
  },
  {
    "id": "woorden-aanvullen-vogels",
    "naam": "Woorden aanvullen: vogels",
    "icoon": "🐾",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit vogels."
  },
  {
    "id": "woorden-aanvullen-watersport",
    "naam": "Woorden aanvullen: watersport",
    "icoon": "🧩",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit watersport."
  },
  {
    "id": "woorden-aanvullen-wintersport",
    "naam": "Woorden aanvullen: wintersport",
    "icoon": "✏️",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit wintersport."
  },
  {
    "id": "woorden-aanvullen-de-boerderij",
    "naam": "Woorden aanvullen: de boerderij",
    "icoon": "✏️",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit de boerderij."
  },
  {
    "id": "woorden-aanvullen-de-herfst",
    "naam": "Woorden aanvullen: de herfst",
    "icoon": "✏️",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit de herfst."
  },
  {
    "id": "woorden-aanvullen-de-keuken",
    "naam": "Woorden aanvullen: de keuken",
    "icoon": "✏",
    "uitleg": "Vul de ontbrekende letters aan en typ het hele woord."
  },
  {
    "id": "woorden-aanvullen-de-lente",
    "naam": "Woorden aanvullen: de lente",
    "icoon": "✏️",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit de lente."
  },
  {
    "id": "woorden-aanvullen-de-ruimte",
    "naam": "Woorden aanvullen: de ruimte",
    "icoon": "✏",
    "uitleg": "Vul de ontbrekende letters aan en typ het hele woord."
  },
  {
    "id": "woorden-aanvullen-de-winter",
    "naam": "Woorden aanvullen: de winter",
    "icoon": "✍️",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit de winter."
  },
  {
    "id": "woorden-aanvullen-de-zomer",
    "naam": "Woorden aanvullen: de zomer",
    "icoon": "✍️",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit de zomer."
  },
  {
    "id": "woorden-aanvullen-het-lichaam",
    "naam": "Woorden aanvullen: het lichaam",
    "icoon": "🔡",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit het lichaam."
  },
  {
    "id": "woorden-aanvullen-wilde-dieren",
    "naam": "Woorden aanvullen: wilde dieren",
    "icoon": "🧩",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit wilde dieren."
  },
  {
    "id": "woorden-aanvullen-eten-en-drinken",
    "naam": "Woorden aanvullen: eten en drinken",
    "icoon": "✏️",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit eten en drinken."
  },
  {
    "id": "woorden-aanvullen-feest-en-taart",
    "naam": "Woorden aanvullen: feest en taart",
    "icoon": "✏️",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit feest en taart."
  },
  {
    "id": "woorden-aanvullen-film-en-televisie",
    "naam": "Woorden aanvullen: film en televisie",
    "icoon": "✳️",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit film en televisie."
  },
  {
    "id": "woorden-aanvullen-huis-en-tuin",
    "naam": "Woorden aanvullen: huis en tuin",
    "icoon": "🧩",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit huis en tuin."
  },
  {
    "id": "woorden-aanvullen-kleuren-en-vormen",
    "naam": "Woorden aanvullen: kleuren en vormen",
    "icoon": "✏️",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit kleuren en vormen."
  },
  {
    "id": "woorden-aanvullen-provincies-en-steden",
    "naam": "Woorden aanvullen: provincies en steden",
    "icoon": "⬜",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit provincies en steden."
  },
  {
    "id": "woorden-aanvullen-weer-en-seizoenen",
    "naam": "Woorden aanvullen: weer en seizoenen",
    "icoon": "✏️",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit weer en seizoenen."
  },
  {
    "id": "woorden-aanvullen-bij-ons-in-nederland",
    "naam": "Woorden aanvullen: bij ons in Nederland",
    "icoon": "⬜",
    "uitleg": "Vul de ontbrekende letters aan in woorden uit bij ons in Nederland."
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
