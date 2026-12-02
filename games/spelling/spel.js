// Spelling -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "spelling-d-of-t",
    "naam": "Spelling: d of t",
    "icoon": "📝",
    "uitleg": "De eeuwige twijfel: kies de juiste spelling."
  },
  {
    "id": "spelling-leenwoorden",
    "naam": "Spelling: leenwoorden",
    "icoon": "🌐",
    "uitleg": "Bureau of buro? Kies de juiste spelling."
  },
  {
    "id": "spellingsrace",
    "naam": "Spellingsrace",
    "icoon": "✍️",
    "uitleg": "Typ de woorden foutloos zo snel als kan."
  },
  {
    "id": "spelling-autosport",
    "naam": "Spelling: autosport",
    "icoon": "✅",
    "uitleg": "Kies de juiste spelling van woorden uit het thema autosport."
  },
  {
    "id": "spelling-balsporten",
    "naam": "Spelling: balsporten",
    "icoon": "✏️",
    "uitleg": "Kies de juiste spelling van woorden uit het thema balsporten."
  },
  {
    "id": "spelling-beroepen",
    "naam": "Spelling: beroepen",
    "icoon": "✅",
    "uitleg": "Kies de juiste spelling van woorden uit het thema beroepen."
  },
  {
    "id": "spelling-boerderijdieren",
    "naam": "Spelling: boerderijdieren",
    "icoon": "✏",
    "uitleg": "Kies de juiste spelling van woorden uit het thema boerderijdieren."
  },
  {
    "id": "spelling-buitenspelen",
    "naam": "Spelling: buitenspelen",
    "icoon": "📝",
    "uitleg": "Kies de juiste schrijfwijze van woorden uit het thema buitenspelen."
  },
  {
    "id": "spelling-dieren",
    "naam": "Spelling: dieren",
    "icoon": "🐾",
    "uitleg": "Kies de juiste spelling van woorden uit het thema dieren."
  },
  {
    "id": "spelling-feestdagen",
    "naam": "Spelling: feestdagen",
    "icoon": "✍️",
    "uitleg": "Kies de juiste spelling van woorden uit het thema feestdagen."
  },
  {
    "id": "spelling-geld",
    "naam": "Spelling: geld",
    "icoon": "🔤",
    "uitleg": "Kies de juiste spelling van woorden uit het thema geld."
  },
  {
    "id": "spelling-geschiedenis",
    "naam": "Spelling: geschiedenis",
    "icoon": "✏️",
    "uitleg": "Kies de juiste spelling van woorden uit het thema geschiedenis."
  },
  {
    "id": "spelling-gevoelens",
    "naam": "Spelling: gevoelens",
    "icoon": "📝",
    "uitleg": "Kies de juiste spelling van woorden uit het thema gevoelens."
  },
  {
    "id": "spelling-huisdieren",
    "naam": "Spelling: huisdieren",
    "icoon": "📝",
    "uitleg": "Kies de juiste spelling van woorden uit het thema huisdieren."
  },
  {
    "id": "spelling-insecten",
    "naam": "Spelling: insecten",
    "icoon": "🐾",
    "uitleg": "Kies de juiste spelling van woorden uit het thema insecten."
  },
  {
    "id": "spelling-kleding",
    "naam": "Spelling: kleding",
    "icoon": "✏️",
    "uitleg": "Kies de juiste spelling van woorden uit het thema kleding."
  },
  {
    "id": "spelling-kunst",
    "naam": "Spelling: kunst",
    "icoon": "📝",
    "uitleg": "Kies de juiste spelling van woorden uit het thema kunst."
  },
  {
    "id": "spelling-landen",
    "naam": "Spelling: landen",
    "icoon": "📝",
    "uitleg": "Kies de juiste spelling van woorden uit het thema landen."
  },
  {
    "id": "spelling-muziek",
    "naam": "Spelling: muziek",
    "icoon": "✏️",
    "uitleg": "Kies de juiste spelling van woorden uit het thema muziek."
  },
  {
    "id": "spelling-muziekinstrumenten",
    "naam": "Spelling: muziekinstrumenten",
    "icoon": "✅",
    "uitleg": "Kies de juiste spelling van woorden uit het thema muziekinstrumenten."
  },
  {
    "id": "spelling-planten",
    "naam": "Spelling: planten",
    "icoon": "✏️",
    "uitleg": "Kies de juiste spelling van woorden uit het thema planten."
  },
  {
    "id": "spelling-reizen",
    "naam": "Spelling: reizen",
    "icoon": "🔤",
    "uitleg": "Kies de juiste spelling van woorden uit het thema reizen."
  },
  {
    "id": "spelling-reptielen",
    "naam": "Spelling: reptielen",
    "icoon": "✏️",
    "uitleg": "Kies de juiste spelling van woorden uit het thema reptielen."
  },
  {
    "id": "spelling-schoolspullen",
    "naam": "Spelling: schoolspullen",
    "icoon": "📝",
    "uitleg": "Kies de juiste spelling van woorden uit het thema schoolspullen."
  },
  {
    "id": "spelling-schoolvakken",
    "naam": "Spelling: schoolvakken",
    "icoon": "📝",
    "uitleg": "Kies de juiste spelling van woorden uit het thema schoolvakken."
  },
  {
    "id": "spelling-sport",
    "naam": "Spelling: sport",
    "icoon": "✏️",
    "uitleg": "Kies de juiste spelling van woorden uit het thema sport."
  },
  {
    "id": "spelling-sprookjes",
    "naam": "Spelling: sprookjes",
    "icoon": "🔤",
    "uitleg": "Kies de juiste spelling van woorden uit het thema sprookjes."
  },
  {
    "id": "spelling-techniek",
    "naam": "Spelling: techniek",
    "icoon": "🔤",
    "uitleg": "Kies de juiste spelling van woorden uit het thema techniek."
  },
  {
    "id": "spelling-vervoer",
    "naam": "Spelling: vervoer",
    "icoon": "✏️",
    "uitleg": "Kies de juiste spelling van woorden uit het thema vervoer."
  },
  {
    "id": "spelling-vissen",
    "naam": "Spelling: vissen",
    "icoon": "🐾",
    "uitleg": "Kies de juiste spelling van woorden uit het thema vissen."
  },
  {
    "id": "spelling-vogels",
    "naam": "Spelling: vogels",
    "icoon": "🐾",
    "uitleg": "Kies de juiste spelling van woorden uit het thema vogels."
  },
  {
    "id": "spelling-watersport",
    "naam": "Spelling: watersport",
    "icoon": "✅",
    "uitleg": "Kies de juiste spelling van woorden uit het thema watersport."
  },
  {
    "id": "spelling-wintersport",
    "naam": "Spelling: wintersport",
    "icoon": "✅",
    "uitleg": "Kies de juiste spelling van woorden uit het thema wintersport."
  },
  {
    "id": "spelling-zeedieren",
    "naam": "Spelling: zeedieren",
    "icoon": "✏️",
    "uitleg": "Kies de juiste spelling van woorden uit het thema zeedieren."
  },
  {
    "id": "spelling-de-boerderij",
    "naam": "Spelling: de boerderij",
    "icoon": "✏️",
    "uitleg": "Kies de juiste spelling van woorden uit het thema de boerderij."
  },
  {
    "id": "spelling-de-herfst",
    "naam": "Spelling: de herfst",
    "icoon": "✏️",
    "uitleg": "Kies de juiste spelling van woorden uit het thema de herfst."
  },
  {
    "id": "spelling-de-keuken",
    "naam": "Spelling: de keuken",
    "icoon": "📝",
    "uitleg": "Kies de juiste schrijfwijze van woorden uit het thema de keuken."
  },
  {
    "id": "spelling-de-lente",
    "naam": "Spelling: de lente",
    "icoon": "📝",
    "uitleg": "Kies de juiste spelling van woorden uit het thema de lente."
  },
  {
    "id": "spelling-de-ruimte",
    "naam": "Spelling: de ruimte",
    "icoon": "📝",
    "uitleg": "Kies de juiste schrijfwijze van woorden uit het thema de ruimte."
  },
  {
    "id": "spelling-de-winter",
    "naam": "Spelling: de winter",
    "icoon": "✏️",
    "uitleg": "Kies de juiste spelling van woorden uit het thema de winter."
  },
  {
    "id": "spelling-de-zomer",
    "naam": "Spelling: de zomer",
    "icoon": "✏️",
    "uitleg": "Kies de juiste spelling van woorden uit het thema de zomer."
  },
  {
    "id": "spelling-het-lichaam",
    "naam": "Spelling: het lichaam",
    "icoon": "✏️",
    "uitleg": "Kies de juiste spelling van woorden uit het thema het lichaam."
  },
  {
    "id": "spelling-wilde-dieren",
    "naam": "Spelling: wilde dieren",
    "icoon": "✏",
    "uitleg": "Kies de juiste spelling van woorden uit het thema wilde dieren."
  },
  {
    "id": "spelling-eten-en-drinken",
    "naam": "Spelling: eten en drinken",
    "icoon": "✏",
    "uitleg": "Kies de juiste spelling van woorden uit het thema eten en drinken."
  },
  {
    "id": "spelling-feest-en-taart",
    "naam": "Spelling: feest en taart",
    "icoon": "✏️",
    "uitleg": "Kies de juiste spelling van woorden uit het thema feest en taart."
  },
  {
    "id": "spelling-film-en-televisie",
    "naam": "Spelling: film en televisie",
    "icoon": "✏️",
    "uitleg": "Kies de juiste spelling van woorden uit het thema film en televisie."
  },
  {
    "id": "spelling-huis-en-tuin",
    "naam": "Spelling: huis en tuin",
    "icoon": "✏",
    "uitleg": "Kies de juiste spelling van woorden uit het thema huis en tuin."
  },
  {
    "id": "spelling-kleuren-en-vormen",
    "naam": "Spelling: kleuren en vormen",
    "icoon": "✏️",
    "uitleg": "Kies de juiste spelling van woorden uit het thema kleuren en vormen."
  },
  {
    "id": "spelling-provincies-en-steden",
    "naam": "Spelling: provincies en steden",
    "icoon": "✏",
    "uitleg": "Kies de juiste spelling van woorden uit het thema provincies en steden."
  },
  {
    "id": "spelling-weer-en-seizoenen",
    "naam": "Spelling: weer en seizoenen",
    "icoon": "✏",
    "uitleg": "Kies de juiste spelling van woorden uit het thema weer en seizoenen."
  },
  {
    "id": "spelling-bij-ons-in-nederland",
    "naam": "Spelling: bij ons in Nederland",
    "icoon": "✏",
    "uitleg": "Kies de juiste spelling van woorden uit het thema bij ons in Nederland."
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
