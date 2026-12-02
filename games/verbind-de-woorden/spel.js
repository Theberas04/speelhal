// Verbind de woorden -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "verbind-de-woorden-autosport",
    "naam": "Verbind de woorden: autosport",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit autosport met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-balsporten",
    "naam": "Verbind de woorden: balsporten",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit balsporten met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-beroepen",
    "naam": "Verbind de woorden: beroepen",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit beroepen met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-boerderijdieren",
    "naam": "Verbind de woorden: boerderijdieren",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit boerderijdieren met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-buitenspelen",
    "naam": "Verbind de woorden: buitenspelen",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit buitenspelen met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-dieren",
    "naam": "Verbind de woorden: dieren",
    "icoon": "🐾",
    "uitleg": "Verbind elk woord uit dieren met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-feestdagen",
    "naam": "Verbind de woorden: feestdagen",
    "icoon": "🔤",
    "uitleg": "Verbind elk woord uit feestdagen met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-geld",
    "naam": "Verbind de woorden: geld",
    "icoon": "🔤",
    "uitleg": "Verbind elk woord uit geld met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-geschiedenis",
    "naam": "Verbind de woorden: geschiedenis",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit geschiedenis met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-gevoelens",
    "naam": "Verbind de woorden: gevoelens",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit gevoelens met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-huisdieren",
    "naam": "Verbind de woorden: huisdieren",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit huisdieren met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-insecten",
    "naam": "Verbind de woorden: insecten",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit insecten met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-kleding",
    "naam": "Verbind de woorden: kleding",
    "icoon": "👕",
    "uitleg": "Verbind elk woord uit kleding met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-kunst",
    "naam": "Verbind de woorden: kunst",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit kunst met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-landen",
    "naam": "Verbind de woorden: landen",
    "icoon": "🔤",
    "uitleg": "Verbind elk woord uit landen met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-muziek",
    "naam": "Verbind de woorden: muziek",
    "icoon": "🎵",
    "uitleg": "Verbind elk woord uit muziek met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-muziekinstrumenten",
    "naam": "Verbind de woorden: muziekinstrumenten",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit muziekinstrumenten met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-planten",
    "naam": "Verbind de woorden: planten",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit planten met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-reizen",
    "naam": "Verbind de woorden: reizen",
    "icoon": "🔤",
    "uitleg": "Verbind elk woord uit reizen met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-reptielen",
    "naam": "Verbind de woorden: reptielen",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit reptielen met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-schoolspullen",
    "naam": "Verbind de woorden: schoolspullen",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit schoolspullen met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-schoolvakken",
    "naam": "Verbind de woorden: schoolvakken",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit schoolvakken met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-sport",
    "naam": "Verbind de woorden: sport",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit sport met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-sprookjes",
    "naam": "Verbind de woorden: sprookjes",
    "icoon": "🔤",
    "uitleg": "Verbind elk woord uit sprookjes met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-techniek",
    "naam": "Verbind de woorden: techniek",
    "icoon": "🔤",
    "uitleg": "Verbind elk woord uit techniek met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-vervoer",
    "naam": "Verbind de woorden: vervoer",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit vervoer met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-vissen",
    "naam": "Verbind de woorden: vissen",
    "icoon": "🐾",
    "uitleg": "Verbind elk woord uit vissen met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-vogels",
    "naam": "Verbind de woorden: vogels",
    "icoon": "🐾",
    "uitleg": "Verbind elk woord uit vogels met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-watersport",
    "naam": "Verbind de woorden: watersport",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit watersport met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-wintersport",
    "naam": "Verbind de woorden: wintersport",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit wintersport met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-de-boerderij",
    "naam": "Verbind de woorden: de boerderij",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit de boerderij met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-de-herfst",
    "naam": "Verbind de woorden: de herfst",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit de herfst met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-de-keuken",
    "naam": "Verbind de woorden: de keuken",
    "icoon": "🔗",
    "uitleg": "Koppel elk woord aan de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-de-lente",
    "naam": "Verbind de woorden: de lente",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit de lente met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-de-ruimte",
    "naam": "Verbind de woorden: de ruimte",
    "icoon": "🔗",
    "uitleg": "Koppel elk woord aan de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-de-winter",
    "naam": "Verbind de woorden: de winter",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit de winter met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-de-zomer",
    "naam": "Verbind de woorden: de zomer",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit de zomer met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-het-lichaam",
    "naam": "Verbind de woorden: het lichaam",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit het lichaam met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-wilde-dieren",
    "naam": "Verbind de woorden: wilde dieren",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit wilde dieren met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-eten-en-drinken",
    "naam": "Verbind de woorden: eten en drinken",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit eten en drinken met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-feest-en-taart",
    "naam": "Verbind de woorden: feest en taart",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit feest en taart met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-film-en-televisie",
    "naam": "Verbind de woorden: film en televisie",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit film en televisie met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-huis-en-tuin",
    "naam": "Verbind de woorden: huis en tuin",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit huis en tuin met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-kleuren-en-vormen",
    "naam": "Verbind de woorden: kleuren en vormen",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit kleuren en vormen met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-provincies-en-steden",
    "naam": "Verbind de woorden: provincies en steden",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit provincies en steden met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-weer-en-seizoenen",
    "naam": "Verbind de woorden: weer en seizoenen",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit weer en seizoenen met de juiste omschrijving."
  },
  {
    "id": "verbind-de-woorden-bij-ons-in-nederland",
    "naam": "Verbind de woorden: bij ons in Nederland",
    "icoon": "🔗",
    "uitleg": "Verbind elk woord uit bij ons in Nederland met de juiste omschrijving."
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
