// Wat hoort er niet bij -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "wat-hoort-er-niet-bij-autosport",
    "naam": "Wat hoort er niet bij? autosport",
    "icoon": "🤔",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van autosport past."
  },
  {
    "id": "wat-hoort-er-niet-bij-balsporten",
    "naam": "Wat hoort er niet bij? balsporten",
    "icoon": "❓",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van balsporten past."
  },
  {
    "id": "wat-hoort-er-niet-bij-beroepen",
    "naam": "Wat hoort er niet bij? beroepen",
    "icoon": "🤔",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van beroepen past."
  },
  {
    "id": "wat-hoort-er-niet-bij-boerderijdieren",
    "naam": "Wat hoort er niet bij? boerderijdieren",
    "icoon": "🚫",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van boerderijdieren past."
  },
  {
    "id": "wat-hoort-er-niet-bij-buitenspelen",
    "naam": "Wat hoort er niet bij? buitenspelen",
    "icoon": "🚫",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van buitenspelen past."
  },
  {
    "id": "wat-hoort-er-niet-bij-dieren",
    "naam": "Wat hoort er niet bij? dieren",
    "icoon": "🐾",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van dieren past."
  },
  {
    "id": "wat-hoort-er-niet-bij-feestdagen",
    "naam": "Wat hoort er niet bij? feestdagen",
    "icoon": "🔤",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van feestdagen past."
  },
  {
    "id": "wat-hoort-er-niet-bij-geld",
    "naam": "Wat hoort er niet bij? geld",
    "icoon": "🔤",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van geld past."
  },
  {
    "id": "wat-hoort-er-niet-bij-geschiedenis",
    "naam": "Wat hoort er niet bij? geschiedenis",
    "icoon": "🚫",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van geschiedenis past."
  },
  {
    "id": "wat-hoort-er-niet-bij-gevoelens",
    "naam": "Wat hoort er niet bij? gevoelens",
    "icoon": "❗",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van gevoelens past."
  },
  {
    "id": "wat-hoort-er-niet-bij-huisdieren",
    "naam": "Wat hoort er niet bij? huisdieren",
    "icoon": "🤔",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van huisdieren past."
  },
  {
    "id": "wat-hoort-er-niet-bij-insecten",
    "naam": "Wat hoort er niet bij? insecten",
    "icoon": "🧐",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van insecten past."
  },
  {
    "id": "wat-hoort-er-niet-bij-kleding",
    "naam": "Wat hoort er niet bij? kleding",
    "icoon": "🚫",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van kleding past."
  },
  {
    "id": "wat-hoort-er-niet-bij-kunst",
    "naam": "Wat hoort er niet bij? kunst",
    "icoon": "🤔",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van kunst past."
  },
  {
    "id": "wat-hoort-er-niet-bij-landen",
    "naam": "Wat hoort er niet bij? landen",
    "icoon": "🔤",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van landen past."
  },
  {
    "id": "wat-hoort-er-niet-bij-muziek",
    "naam": "Wat hoort er niet bij? muziek",
    "icoon": "🎵",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van muziek past."
  },
  {
    "id": "wat-hoort-er-niet-bij-muziekinstrumenten",
    "naam": "Wat hoort er niet bij? muziekinstrumenten",
    "icoon": "🚫",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van muziekinstrumenten past."
  },
  {
    "id": "wat-hoort-er-niet-bij-planten",
    "naam": "Wat hoort er niet bij? planten",
    "icoon": "❓",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van planten past."
  },
  {
    "id": "wat-hoort-er-niet-bij-reizen",
    "naam": "Wat hoort er niet bij? reizen",
    "icoon": "🔤",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van reizen past."
  },
  {
    "id": "wat-hoort-er-niet-bij-reptielen",
    "naam": "Wat hoort er niet bij? reptielen",
    "icoon": "🧐",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van reptielen past."
  },
  {
    "id": "wat-hoort-er-niet-bij-schoolspullen",
    "naam": "Wat hoort er niet bij? schoolspullen",
    "icoon": "🤔",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van schoolspullen past."
  },
  {
    "id": "wat-hoort-er-niet-bij-schoolvakken",
    "naam": "Wat hoort er niet bij? schoolvakken",
    "icoon": "🤔",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van schoolvakken past."
  },
  {
    "id": "wat-hoort-er-niet-bij-sport",
    "naam": "Wat hoort er niet bij? sport",
    "icoon": "❓",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van sport past."
  },
  {
    "id": "wat-hoort-er-niet-bij-sprookjes",
    "naam": "Wat hoort er niet bij? sprookjes",
    "icoon": "🔤",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van sprookjes past."
  },
  {
    "id": "wat-hoort-er-niet-bij-techniek",
    "naam": "Wat hoort er niet bij? techniek",
    "icoon": "🔤",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van techniek past."
  },
  {
    "id": "wat-hoort-er-niet-bij-vervoer",
    "naam": "Wat hoort er niet bij? vervoer",
    "icoon": "❓",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van vervoer past."
  },
  {
    "id": "wat-hoort-er-niet-bij-vissen",
    "naam": "Wat hoort er niet bij? vissen",
    "icoon": "🐾",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van vissen past."
  },
  {
    "id": "wat-hoort-er-niet-bij-vogels",
    "naam": "Wat hoort er niet bij? vogels",
    "icoon": "🐾",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van vogels past."
  },
  {
    "id": "wat-hoort-er-niet-bij-watersport",
    "naam": "Wat hoort er niet bij? watersport",
    "icoon": "🤔",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van watersport past."
  },
  {
    "id": "wat-hoort-er-niet-bij-wintersport",
    "naam": "Wat hoort er niet bij? wintersport",
    "icoon": "🚫",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van wintersport past."
  },
  {
    "id": "wat-hoort-er-niet-bij-de-boerderij",
    "naam": "Wat hoort er niet bij? de boerderij",
    "icoon": "🤔",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van de boerderij past."
  },
  {
    "id": "wat-hoort-er-niet-bij-de-herfst",
    "naam": "Wat hoort er niet bij? de herfst",
    "icoon": "🤔",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van de herfst past."
  },
  {
    "id": "wat-hoort-er-niet-bij-de-keuken",
    "naam": "Wat hoort er niet bij? de keuken",
    "icoon": "🔍",
    "uitleg": "Wijs het woord aan dat niet bij het thema de keuken hoort."
  },
  {
    "id": "wat-hoort-er-niet-bij-de-lente",
    "naam": "Wat hoort er niet bij? de lente",
    "icoon": "🤔",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van de lente past."
  },
  {
    "id": "wat-hoort-er-niet-bij-de-ruimte",
    "naam": "Wat hoort er niet bij? de ruimte",
    "icoon": "🔍",
    "uitleg": "Wijs het woord aan dat niet bij het thema de ruimte hoort."
  },
  {
    "id": "wat-hoort-er-niet-bij-de-winter",
    "naam": "Wat hoort er niet bij? de winter",
    "icoon": "🤔",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van de winter past."
  },
  {
    "id": "wat-hoort-er-niet-bij-de-zomer",
    "naam": "Wat hoort er niet bij? de zomer",
    "icoon": "🤔",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van de zomer past."
  },
  {
    "id": "wat-hoort-er-niet-bij-het-lichaam",
    "naam": "Wat hoort er niet bij? het lichaam",
    "icoon": "🚫",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van het lichaam past."
  },
  {
    "id": "wat-hoort-er-niet-bij-wilde-dieren",
    "naam": "Wat hoort er niet bij? wilde dieren",
    "icoon": "🚫",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van wilde dieren past."
  },
  {
    "id": "wat-hoort-er-niet-bij-eten-en-drinken",
    "naam": "Wat hoort er niet bij? eten en drinken",
    "icoon": "🤔",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van eten en drinken past."
  },
  {
    "id": "wat-hoort-er-niet-bij-feest-en-taart",
    "naam": "Wat hoort er niet bij? feest en taart",
    "icoon": "❓",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van feest en taart past."
  },
  {
    "id": "wat-hoort-er-niet-bij-film-en-televisie",
    "naam": "Wat hoort er niet bij? film en televisie",
    "icoon": "🚫",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van film en televisie past."
  },
  {
    "id": "wat-hoort-er-niet-bij-huis-en-tuin",
    "naam": "Wat hoort er niet bij? huis en tuin",
    "icoon": "🔍",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van huis en tuin past."
  },
  {
    "id": "wat-hoort-er-niet-bij-kleuren-en-vormen",
    "naam": "Wat hoort er niet bij? kleuren en vormen",
    "icoon": "🤔",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van kleuren en vormen past."
  },
  {
    "id": "wat-hoort-er-niet-bij-provincies-en-steden",
    "naam": "Wat hoort er niet bij? provincies en steden",
    "icoon": "❗",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van provincies en steden past."
  },
  {
    "id": "wat-hoort-er-niet-bij-weer-en-seizoenen",
    "naam": "Wat hoort er niet bij? weer en seizoenen",
    "icoon": "🔍",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van weer en seizoenen past."
  },
  {
    "id": "wat-hoort-er-niet-bij-bij-ons-in-nederland",
    "naam": "Wat hoort er niet bij? bij ons in Nederland",
    "icoon": "❗",
    "uitleg": "Wijs het woord aan dat niet in het rijtje van bij ons in Nederland past."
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
