// Memory -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "memory-6x6",
    "naam": "Memory 6×6",
    "icoon": "▦",
    "uitleg": "Achttien paren: een lange zit."
  },
  {
    "id": "memory-groot-autosport",
    "naam": "Memory groot: autosport",
    "icoon": "🧠",
    "uitleg": "Memory over autosport met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-balsporten",
    "naam": "Memory groot: balsporten",
    "icoon": "🧠",
    "uitleg": "Zoek de paren met dezelfde woorden bij elkaar."
  },
  {
    "id": "memory-groot-beroepen",
    "naam": "Memory groot: beroepen",
    "icoon": "🧰",
    "uitleg": "Memory over beroepen met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-boerderij",
    "naam": "Memory groot: boerderij",
    "icoon": "🧠",
    "uitleg": "Memory over boerderij met meer kaartjes en een klok."
  },
  {
    "id": "memory-groot-boerderijdieren",
    "naam": "Memory groot: boerderijdieren",
    "icoon": "🐮",
    "uitleg": "Memory over boerderijdieren met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-buitenspelen",
    "naam": "Memory groot: buitenspelen",
    "icoon": "🎯",
    "uitleg": "Memory over buitenspelen met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-cijfers",
    "naam": "Memory groot: cijfers",
    "icoon": "🔢",
    "uitleg": "Memory over cijfers met meer kaartjes en een klok."
  },
  {
    "id": "memory-groot-dieren",
    "naam": "Memory groot: dieren",
    "icoon": "🧠",
    "uitleg": "Memory over dieren met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-feestdagen",
    "naam": "Memory groot: feestdagen",
    "icoon": "🎇",
    "uitleg": "Memory over feestdagen met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-geld",
    "naam": "Memory groot: geld",
    "icoon": "🧠",
    "uitleg": "Memory over geld met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-geschiedenis",
    "naam": "Memory groot: geschiedenis",
    "icoon": "📜",
    "uitleg": "Memory over geschiedenis met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-gevoelens",
    "naam": "Memory groot: gevoelens",
    "icoon": "🧠",
    "uitleg": "Memory over gevoelens met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-huisdieren",
    "naam": "Memory groot: huisdieren",
    "icoon": "🐾",
    "uitleg": "Memory over huisdieren met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-insecten",
    "naam": "Memory groot: insecten",
    "icoon": "🧠",
    "uitleg": "Memory over insecten met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-kleding",
    "naam": "Memory groot: kleding",
    "icoon": "👕",
    "uitleg": "Memory over kleding met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-kunst",
    "naam": "Memory groot: kunst",
    "icoon": "🧠",
    "uitleg": "Memory over kunst met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-landen",
    "naam": "Memory groot: landen",
    "icoon": "🌍",
    "uitleg": "Memory over landen met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-letters",
    "naam": "Memory groot: letters",
    "icoon": "🔤",
    "uitleg": "Memory over letters met meer kaartjes en een klok."
  },
  {
    "id": "memory-groot-muziek",
    "naam": "Memory groot: muziek",
    "icoon": "🎵",
    "uitleg": "Memory over muziek met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-muziekinstrumenten",
    "naam": "Memory groot: muziekinstrumenten",
    "icoon": "🎼",
    "uitleg": "Memory over muziekinstrumenten met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-planten",
    "naam": "Memory groot: planten",
    "icoon": "🌱",
    "uitleg": "Memory over planten met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-reizen",
    "naam": "Memory groot: reizen",
    "icoon": "🧠",
    "uitleg": "Memory over reizen met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-reptielen",
    "naam": "Memory groot: reptielen",
    "icoon": "🧠",
    "uitleg": "Memory over reptielen met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-schoolspullen",
    "naam": "Memory groot: schoolspullen",
    "icoon": "🎒",
    "uitleg": "Memory over schoolspullen met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-schoolvakken",
    "naam": "Memory groot: schoolvakken",
    "icoon": "🧠",
    "uitleg": "Memory over schoolvakken met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-sport",
    "naam": "Memory groot: sport",
    "icoon": "🏅",
    "uitleg": "Memory over sport met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-sprookjes",
    "naam": "Memory groot: sprookjes",
    "icoon": "🃏",
    "uitleg": "Memory over sprookjes met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-techniek",
    "naam": "Memory groot: techniek",
    "icoon": "🧠",
    "uitleg": "Memory over techniek met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-vervoer",
    "naam": "Memory groot: vervoer",
    "icoon": "🚌",
    "uitleg": "Memory over vervoer met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-vissen",
    "naam": "Memory groot: vissen",
    "icoon": "🧠",
    "uitleg": "Memory over vissen met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-vogels",
    "naam": "Memory groot: vogels",
    "icoon": "🧠",
    "uitleg": "Memory over vogels met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-vormen",
    "naam": "Memory groot: vormen",
    "icoon": "🔷",
    "uitleg": "Memory over vormen met meer kaartjes en een klok."
  },
  {
    "id": "memory-groot-watersport",
    "naam": "Memory groot: watersport",
    "icoon": "🧠",
    "uitleg": "Memory over watersport met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-winter",
    "naam": "Memory groot: winter",
    "icoon": "🧠",
    "uitleg": "Memory over winter met meer kaartjes en een klok."
  },
  {
    "id": "memory-groot-wintersport",
    "naam": "Memory groot: wintersport",
    "icoon": "🧠",
    "uitleg": "Memory over wintersport met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-zeedieren",
    "naam": "Memory groot: zeedieren",
    "icoon": "🐠",
    "uitleg": "Memory over zeedieren met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-met-cijfers",
    "naam": "Memory met cijfers",
    "icoon": "🔢",
    "uitleg": "Zoek de kaartjes bij elkaar in een memoryspel over cijfers (bijvoorbeeld 1-2-3-4)."
  },
  {
    "id": "memory-met-kleuren",
    "naam": "Memory met kleuren",
    "icoon": "🎨",
    "uitleg": "Kleurnuances uit elkaar houden."
  },
  {
    "id": "memory-met-letters",
    "naam": "Memory met letters",
    "icoon": "🔤",
    "uitleg": "Hoofdletters tegen kleine letters."
  },
  {
    "id": "memory-groot-de-boerderij",
    "naam": "Memory groot: de boerderij",
    "icoon": "🧠",
    "uitleg": "Memory over de boerderij met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-de-herfst",
    "naam": "Memory groot: de herfst",
    "icoon": "🧠",
    "uitleg": "Memory over de herfst met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-de-keuken",
    "naam": "Memory groot: de keuken",
    "icoon": "🍳",
    "uitleg": "Memory over de keuken met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-de-lente",
    "naam": "Memory groot: de lente",
    "icoon": "🧠",
    "uitleg": "Memory over de lente met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-de-ruimte",
    "naam": "Memory groot: de ruimte",
    "icoon": "🚀",
    "uitleg": "Memory over de ruimte met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-de-winter",
    "naam": "Memory groot: de winter",
    "icoon": "🧠",
    "uitleg": "Memory over de winter met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-de-zomer",
    "naam": "Memory groot: de zomer",
    "icoon": "🧠",
    "uitleg": "Zoek de paren met dezelfde woorden bij elkaar."
  },
  {
    "id": "memory-groot-het-lichaam",
    "naam": "Memory groot: het lichaam",
    "icoon": "🧠",
    "uitleg": "Memory over het lichaam met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-wilde-dieren",
    "naam": "Memory groot: wilde dieren",
    "icoon": "🦁",
    "uitleg": "Memory over wilde dieren met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-eten-en-drinken",
    "naam": "Memory groot: eten en drinken",
    "icoon": "🧠",
    "uitleg": "Memory over eten en drinken met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-feest-en-taart",
    "naam": "Memory groot: feest en taart",
    "icoon": "🧠",
    "uitleg": "Zoek de paren met dezelfde woorden bij elkaar."
  },
  {
    "id": "memory-groot-film-en-televisie",
    "naam": "Memory groot: film en televisie",
    "icoon": "📺",
    "uitleg": "Memory over film en televisie met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-huis-en-tuin",
    "naam": "Memory groot: huis en tuin",
    "icoon": "🏡",
    "uitleg": "Memory over huis en tuin met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-kleuren-en-vormen",
    "naam": "Memory groot: kleuren en vormen",
    "icoon": "🖌️",
    "uitleg": "Memory over kleuren en vormen met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-provincies-en-steden",
    "naam": "Memory groot: provincies en steden",
    "icoon": "🧠",
    "uitleg": "Memory over provincies en steden met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-weer-en-seizoenen",
    "naam": "Memory groot: weer en seizoenen",
    "icoon": "⛅",
    "uitleg": "Memory over weer en seizoenen met meer kaartjes en een klok erbij."
  },
  {
    "id": "memory-groot-bij-ons-in-nederland",
    "naam": "Memory groot: bij ons in Nederland",
    "icoon": "🧠",
    "uitleg": "Memory over bij ons in Nederland met meer kaartjes en een klok erbij."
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
