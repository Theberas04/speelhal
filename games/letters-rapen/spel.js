// Letters rapen -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "letters-rapen-autosport",
    "naam": "Letters rapen: autosport",
    "icoon": "🔤",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit autosport."
  },
  {
    "id": "letters-rapen-balsporten",
    "naam": "Letters rapen: balsporten",
    "icoon": "🔤",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit balsporten."
  },
  {
    "id": "letters-rapen-beroepen",
    "naam": "Letters rapen: beroepen",
    "icoon": "🔤",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit beroepen."
  },
  {
    "id": "letters-rapen-boerderijdieren",
    "naam": "Letters rapen: boerderijdieren",
    "icoon": "🎣",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit boerderijdieren."
  },
  {
    "id": "letters-rapen-buitenspelen",
    "naam": "Letters rapen: buitenspelen",
    "icoon": "🔤",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit buitenspelen."
  },
  {
    "id": "letters-rapen-dieren",
    "naam": "Letters rapen: dieren",
    "icoon": "🔤",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit dieren."
  },
  {
    "id": "letters-rapen-feestdagen",
    "naam": "Letters rapen: feestdagen",
    "icoon": "🔤",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit feestdagen."
  },
  {
    "id": "letters-rapen-geld",
    "naam": "Letters rapen: geld",
    "icoon": "🔤",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit geld."
  },
  {
    "id": "letters-rapen-geschiedenis",
    "naam": "Letters rapen: geschiedenis",
    "icoon": "🧺",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit geschiedenis."
  },
  {
    "id": "letters-rapen-gevoelens",
    "naam": "Letters rapen: gevoelens",
    "icoon": "🔤",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit gevoelens."
  },
  {
    "id": "letters-rapen-huisdieren",
    "naam": "Letters rapen: huisdieren",
    "icoon": "🔤",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit huisdieren."
  },
  {
    "id": "letters-rapen-insecten",
    "naam": "Letters rapen: insecten",
    "icoon": "🔤",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit insecten."
  },
  {
    "id": "letters-rapen-kleding",
    "naam": "Letters rapen: kleding",
    "icoon": "🔡",
    "uitleg": "Maak zoveel mogelijk kledingwoorden met de gegeven letters."
  },
  {
    "id": "letters-rapen-kunst",
    "naam": "Letters rapen: kunst",
    "icoon": "🔤",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit kunst."
  },
  {
    "id": "letters-rapen-landen",
    "naam": "Letters rapen: landen",
    "icoon": "🔠",
    "uitleg": "Verzamel letters en maak de woorden uit landen."
  },
  {
    "id": "letters-rapen-muziek",
    "naam": "Letters rapen: muziek",
    "icoon": "🎵",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit muziek."
  },
  {
    "id": "letters-rapen-muziekinstrumenten",
    "naam": "Letters rapen: muziekinstrumenten",
    "icoon": "🔤",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit muziekinstrumenten."
  },
  {
    "id": "letters-rapen-planten",
    "naam": "Letters rapen: planten",
    "icoon": "🔠",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit planten."
  },
  {
    "id": "letters-rapen-reizen",
    "naam": "Letters rapen: reizen",
    "icoon": "🔤",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit reizen."
  },
  {
    "id": "letters-rapen-reptielen",
    "naam": "Letters rapen: reptielen",
    "icoon": "🔤",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit reptielen."
  },
  {
    "id": "letters-rapen-schoolspullen",
    "naam": "Letters rapen: schoolspullen",
    "icoon": "🔡",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit schoolspullen."
  },
  {
    "id": "letters-rapen-schoolvakken",
    "naam": "Letters rapen: schoolvakken",
    "icoon": "🔡",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit schoolvakken."
  },
  {
    "id": "letters-rapen-sport",
    "naam": "Letters rapen: sport",
    "icoon": "🔤",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit sport."
  },
  {
    "id": "letters-rapen-sprookjes",
    "naam": "Letters rapen: sprookjes",
    "icoon": "🔤",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit sprookjes."
  },
  {
    "id": "letters-rapen-techniek",
    "naam": "Letters rapen: techniek",
    "icoon": "🔤",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit techniek."
  },
  {
    "id": "letters-rapen-vervoer",
    "naam": "Letters rapen: vervoer",
    "icoon": "🔤",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit vervoer."
  },
  {
    "id": "letters-rapen-vissen",
    "naam": "Letters rapen: vissen",
    "icoon": "🔤",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit vissen."
  },
  {
    "id": "letters-rapen-vogels",
    "naam": "Letters rapen: vogels",
    "icoon": "🔤",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit vogels."
  },
  {
    "id": "letters-rapen-watersport",
    "naam": "Letters rapen: watersport",
    "icoon": "🔤",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit watersport."
  },
  {
    "id": "letters-rapen-wintersport",
    "naam": "Letters rapen: wintersport",
    "icoon": "🔤",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit wintersport."
  },
  {
    "id": "letters-rapen-zeedieren",
    "naam": "Letters rapen: zeedieren",
    "icoon": "🔤",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit zeedieren."
  },
  {
    "id": "letters-rapen-de-boerderij",
    "naam": "Letters rapen: de boerderij",
    "icoon": "🔤",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit de boerderij."
  },
  {
    "id": "letters-rapen-de-herfst",
    "naam": "Letters rapen: de herfst",
    "icoon": "🔤",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit de herfst."
  },
  {
    "id": "letters-rapen-de-keuken",
    "naam": "Letters rapen: de keuken",
    "icoon": "🔤",
    "uitleg": "Maak zoveel mogelijk woorden uit het thema met de letters die je ziet."
  },
  {
    "id": "letters-rapen-de-lente",
    "naam": "Letters rapen: de lente",
    "icoon": "🔤",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit de lente."
  },
  {
    "id": "letters-rapen-de-ruimte",
    "naam": "Letters rapen: de ruimte",
    "icoon": "🔤",
    "uitleg": "Maak zoveel mogelijk woorden uit het thema met de letters die je ziet."
  },
  {
    "id": "letters-rapen-de-winter",
    "naam": "Letters rapen: de winter",
    "icoon": "🔤",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit de winter."
  },
  {
    "id": "letters-rapen-de-zomer",
    "naam": "Letters rapen: de zomer",
    "icoon": "🔤",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit de zomer."
  },
  {
    "id": "letters-rapen-het-lichaam",
    "naam": "Letters rapen: het lichaam",
    "icoon": "🔠",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit het lichaam."
  },
  {
    "id": "letters-rapen-wilde-dieren",
    "naam": "Letters rapen: wilde dieren",
    "icoon": "🎣",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit wilde dieren."
  },
  {
    "id": "letters-rapen-eten-en-drinken",
    "naam": "Letters rapen: eten en drinken",
    "icoon": "🔤",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit eten en drinken."
  },
  {
    "id": "letters-rapen-feest-en-taart",
    "naam": "Letters rapen: feest en taart",
    "icoon": "🔤",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit feest en taart."
  },
  {
    "id": "letters-rapen-film-en-televisie",
    "naam": "Letters rapen: film en televisie",
    "icoon": "🧺",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit film en televisie."
  },
  {
    "id": "letters-rapen-huis-en-tuin",
    "naam": "Letters rapen: huis en tuin",
    "icoon": "🔤",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit huis en tuin."
  },
  {
    "id": "letters-rapen-kleuren-en-vormen",
    "naam": "Letters rapen: kleuren en vormen",
    "icoon": "🔤",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit kleuren en vormen."
  },
  {
    "id": "letters-rapen-provincies-en-steden",
    "naam": "Letters rapen: provincies en steden",
    "icoon": "📥",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit provincies en steden."
  },
  {
    "id": "letters-rapen-weer-en-seizoenen",
    "naam": "Letters rapen: weer en seizoenen",
    "icoon": "🔤",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit weer en seizoenen."
  },
  {
    "id": "letters-rapen-bij-ons-in-nederland",
    "naam": "Letters rapen: bij ons in Nederland",
    "icoon": "📥",
    "uitleg": "Verzamel letters en maak zoveel mogelijk woorden uit bij ons in Nederland."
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
