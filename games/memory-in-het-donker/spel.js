// Memory in het donker -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "memory-in-het-donker-beroeper",
    "naam": "Memory in het donker: beroeper",
    "icoon": "🃏",
    "uitleg": "Memory over beroeper waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-bloemen",
    "naam": "Memory in het donker: bloemen",
    "icoon": "🃏",
    "uitleg": "Memory over bloemen waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-emoticons",
    "naam": "Memory in het donker: emoticons",
    "icoon": "😊",
    "uitleg": "Memory over emoticons waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-fruit",
    "naam": "Memory in het donker: fruit",
    "icoon": "🍇",
    "uitleg": "Memory over fruit waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-gereedschap",
    "naam": "Memory in het donker: gereedschap",
    "icoon": "🧠",
    "uitleg": "Memory over gereedschap waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-kinderen",
    "naam": "Memory in het donker: kinderen",
    "icoon": "🃏",
    "uitleg": "Memory over kinderen waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-snoep",
    "naam": "Memory in het donker: snoep",
    "icoon": "🃏",
    "uitleg": "Memory over snoep waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-vlaggen",
    "naam": "Memory in het donker: vlaggen",
    "icoon": "🏳️",
    "uitleg": "Memory over vlaggen waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-voertuigen",
    "naam": "Memory in het donker: voertuigen",
    "icoon": "🧠",
    "uitleg": "Memory over voertuigen waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-vruchten-van-de-zomer",
    "naam": "Memory in het donker: vruchten van de zomer",
    "icoon": "🧠",
    "uitleg": "Memory over vruchten van de zomer waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-weer",
    "naam": "Memory in het donker: weer",
    "icoon": "🧠",
    "uitleg": "Memory over weer waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-autosport",
    "naam": "Memory in het donker: autosport",
    "icoon": "🧠",
    "uitleg": "Memory over autosport waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-balsporten",
    "naam": "Memory in het donker: balsporten",
    "icoon": "🧠",
    "uitleg": "Memory over balsporten waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-beroepen",
    "naam": "Memory in het donker: beroepen",
    "icoon": "🕶️",
    "uitleg": "Memory over beroepen waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-boerderij",
    "naam": "Memory in het donker: boerderij",
    "icoon": "🧠",
    "uitleg": "Memory over boerderij waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-boerderijdieren",
    "naam": "Memory in het donker: boerderijdieren",
    "icoon": "🐮",
    "uitleg": "Memory over boerderijdieren waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-buitenspelen",
    "naam": "Memory in het donker: buitenspelen",
    "icoon": "🌙",
    "uitleg": "Memory over buitenspelen waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-cijfers",
    "naam": "Memory in het donker: cijfers",
    "icoon": "🔢",
    "uitleg": "Memory over cijfers waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-dieren",
    "naam": "Memory in het donker: dieren",
    "icoon": "🧠",
    "uitleg": "Memory over dieren waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-feestdagen",
    "naam": "Memory in het donker: feestdagen",
    "icoon": "🎆",
    "uitleg": "Memory over feestdagen waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-geld",
    "naam": "Memory in het donker: geld",
    "icoon": "🧠",
    "uitleg": "Memory over geld waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-geschiedenis",
    "naam": "Memory in het donker: geschiedenis",
    "icoon": "🕯️",
    "uitleg": "Memory over geschiedenis waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-gevoelens",
    "naam": "Memory in het donker: gevoelens",
    "icoon": "🧠",
    "uitleg": "Memory over gevoelens waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-huisdieren",
    "naam": "Memory in het donker: huisdieren",
    "icoon": "🐾",
    "uitleg": "Memory over huisdieren waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-insecten",
    "naam": "Memory in het donker: insecten",
    "icoon": "🧠",
    "uitleg": "Memory over insecten waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-kleding",
    "naam": "Memory in het donker: kleding",
    "icoon": "👕",
    "uitleg": "Memory over kleding waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-kunst",
    "naam": "Memory in het donker: kunst",
    "icoon": "🧠",
    "uitleg": "Memory over kunst waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-landen",
    "naam": "Memory in het donker: landen",
    "icoon": "🧠",
    "uitleg": "Memory over landen waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-letters",
    "naam": "Memory in het donker: letters",
    "icoon": "🔤",
    "uitleg": "Memory over letters waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-muziek",
    "naam": "Memory in het donker: muziek",
    "icoon": "🎧",
    "uitleg": "Memory over muziek waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-muziekinstrumenten",
    "naam": "Memory in het donker: muziekinstrumenten",
    "icoon": "🌙",
    "uitleg": "Memory over muziekinstrumenten waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-planten",
    "naam": "Memory in het donker: planten",
    "icoon": "🌱",
    "uitleg": "Memory over planten waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-reizen",
    "naam": "Memory in het donker: reizen",
    "icoon": "🧠",
    "uitleg": "Memory over reizen waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-reptielen",
    "naam": "Memory in het donker: reptielen",
    "icoon": "🧠",
    "uitleg": "Memory over reptielen waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-schoolspullen",
    "naam": "Memory in het donker: schoolspullen",
    "icoon": "🎒",
    "uitleg": "Memory over schoolspullen waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-schoolvakken",
    "naam": "Memory in het donker: schoolvakken",
    "icoon": "🌙",
    "uitleg": "Memory over schoolvakken waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-sport",
    "naam": "Memory in het donker: sport",
    "icoon": "🥅",
    "uitleg": "Memory over sport waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-sprookjes",
    "naam": "Memory in het donker: sprookjes",
    "icoon": "🌙",
    "uitleg": "Memory over sprookjes waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-techniek",
    "naam": "Memory in het donker: techniek",
    "icoon": "🧠",
    "uitleg": "Memory over techniek waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-vervoer",
    "naam": "Memory in het donker: vervoer",
    "icoon": "🚌",
    "uitleg": "Memory over vervoer waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-vissen",
    "naam": "Memory in het donker: vissen",
    "icoon": "🧠",
    "uitleg": "Memory over vissen waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-vogels",
    "naam": "Memory in het donker: vogels",
    "icoon": "🐦",
    "uitleg": "Memory over vogels waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-vormen",
    "naam": "Memory in het donker: vormen",
    "icoon": "🔷",
    "uitleg": "Memory over vormen waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-watersport",
    "naam": "Memory in het donker: watersport",
    "icoon": "🧠",
    "uitleg": "Memory over watersport waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-winter",
    "naam": "Memory in het donker: winter",
    "icoon": "🧠",
    "uitleg": "Memory over winter waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-wintersport",
    "naam": "Memory in het donker: wintersport",
    "icoon": "🌙",
    "uitleg": "Memory over wintersport waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-zeedieren",
    "naam": "Memory in het donker: zeedieren",
    "icoon": "🌊",
    "uitleg": "Memory over zeedieren waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-de-boerderij",
    "naam": "Memory in het donker: de boerderij",
    "icoon": "🧠",
    "uitleg": "Memory over de boerderij waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-de-herfst",
    "naam": "Memory in het donker: de herfst",
    "icoon": "🌙",
    "uitleg": "Memory over de herfst waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-de-keuken",
    "naam": "Memory in het donker: de keuken",
    "icoon": "🍳",
    "uitleg": "Memory over de keuken waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-de-lente",
    "naam": "Memory in het donker: de lente",
    "icoon": "🌙",
    "uitleg": "Memory over de lente waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-de-ruimte",
    "naam": "Memory in het donker: de ruimte",
    "icoon": "🚀",
    "uitleg": "Memory over de ruimte waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-de-winter",
    "naam": "Memory in het donker: de winter",
    "icoon": "🌙",
    "uitleg": "Memory over de winter waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-de-zomer",
    "naam": "Memory in het donker: de zomer",
    "icoon": "🧠",
    "uitleg": "Zoek de paren met dezelfde woorden bij elkaar."
  },
  {
    "id": "memory-in-het-donker-het-lichaam",
    "naam": "Memory in het donker: het lichaam",
    "icoon": "🖐️",
    "uitleg": "Memory over het lichaam waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-wilde-dieren",
    "naam": "Memory in het donker: wilde dieren",
    "icoon": "🦁",
    "uitleg": "Memory over wilde dieren waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-eten-en-drinken",
    "naam": "Memory in het donker: eten en drinken",
    "icoon": "🧠",
    "uitleg": "Memory over eten en drinken waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-feest-en-taart",
    "naam": "Memory in het donker: feest en taart",
    "icoon": "🧠",
    "uitleg": "Zoek de paren met dezelfde woorden bij elkaar."
  },
  {
    "id": "memory-in-het-donker-film-en-televisie",
    "naam": "Memory in het donker: film en televisie",
    "icoon": "📽️",
    "uitleg": "Memory over film en televisie waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-huis-en-tuin",
    "naam": "Memory in het donker: huis en tuin",
    "icoon": "🏡",
    "uitleg": "Memory over huis en tuin waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-kleuren-en-vormen",
    "naam": "Memory in het donker: kleuren en vormen",
    "icoon": "🌈",
    "uitleg": "Memory over kleuren en vormen waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-provincies-en-steden",
    "naam": "Memory in het donker: provincies en steden",
    "icoon": "🌙",
    "uitleg": "Memory over provincies en steden waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-weer-en-seizoenen",
    "naam": "Memory in het donker: weer en seizoenen",
    "icoon": "🌦️",
    "uitleg": "Memory over weer en seizoenen waarbij de kaartjes eerst heel even te zien zijn."
  },
  {
    "id": "memory-in-het-donker-bij-ons-in-nederland",
    "naam": "Memory in het donker: bij ons in Nederland",
    "icoon": "🌙",
    "uitleg": "Memory over bij ons in Nederland waarbij de kaartjes eerst heel even te zien zijn."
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
