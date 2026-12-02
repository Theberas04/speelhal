// Memory met woorden -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "memory-met-woorden-autosport",
    "naam": "Memory met woorden: autosport",
    "icoon": "🧠",
    "uitleg": "Zoek de woorden uit het thema autosport bij elkaar."
  },
  {
    "id": "memory-met-woorden-balsporten",
    "naam": "Memory met woorden: balsporten",
    "icoon": "🧠",
    "uitleg": "Zoek de woorden uit het thema balsporten bij elkaar."
  },
  {
    "id": "memory-met-woorden-beroepen",
    "naam": "Memory met woorden: beroepen",
    "icoon": "👷",
    "uitleg": "Zoek de woorden uit het thema beroepen bij elkaar."
  },
  {
    "id": "memory-met-woorden-boerderijdieren",
    "naam": "Memory met woorden: boerderijdieren",
    "icoon": "🐮",
    "uitleg": "Zoek de woorden uit het thema boerderijdieren bij elkaar."
  },
  {
    "id": "memory-met-woorden-buitenspelen",
    "naam": "Memory met woorden: buitenspelen",
    "icoon": "🏞️",
    "uitleg": "Zoek de woorden uit het thema buitenspelen bij elkaar."
  },
  {
    "id": "memory-met-woorden-dieren",
    "naam": "Memory met woorden: dieren",
    "icoon": "🧠",
    "uitleg": "Zoek de woorden uit het thema dieren bij elkaar."
  },
  {
    "id": "memory-met-woorden-feestdagen",
    "naam": "Memory met woorden: feestdagen",
    "icoon": "🎊",
    "uitleg": "Zoek de woorden uit het thema feestdagen bij elkaar."
  },
  {
    "id": "memory-met-woorden-geld",
    "naam": "Memory met woorden: geld",
    "icoon": "🧠",
    "uitleg": "Zoek de woorden uit het thema geld bij elkaar."
  },
  {
    "id": "memory-met-woorden-geschiedenis",
    "naam": "Memory met woorden: geschiedenis",
    "icoon": "🏛️",
    "uitleg": "Zoek de woorden uit het thema geschiedenis bij elkaar."
  },
  {
    "id": "memory-met-woorden-gevoelens",
    "naam": "Memory met woorden: gevoelens",
    "icoon": "🧠",
    "uitleg": "Zoek de woorden uit het thema gevoelens bij elkaar."
  },
  {
    "id": "memory-met-woorden-huisdieren",
    "naam": "Memory met woorden: huisdieren",
    "icoon": "🐶",
    "uitleg": "Zoek de woorden uit het thema huisdieren bij elkaar."
  },
  {
    "id": "memory-met-woorden-insecten",
    "naam": "Memory met woorden: insecten",
    "icoon": "🧠",
    "uitleg": "Zoek de woorden uit het thema insecten bij elkaar."
  },
  {
    "id": "memory-met-woorden-kleding",
    "naam": "Memory met woorden: kleding",
    "icoon": "👕",
    "uitleg": "Zoek de woorden uit het thema kleding bij elkaar."
  },
  {
    "id": "memory-met-woorden-kunst",
    "naam": "Memory met woorden: kunst",
    "icoon": "🧠",
    "uitleg": "Zoek de woorden uit het thema kunst bij elkaar."
  },
  {
    "id": "memory-met-woorden-landen",
    "naam": "Memory met woorden: landen",
    "icoon": "🧠",
    "uitleg": "Zoek de woorden uit het thema landen bij elkaar."
  },
  {
    "id": "memory-met-woorden-muziek",
    "naam": "Memory met woorden: muziek",
    "icoon": "🎵",
    "uitleg": "Zoek de woorden uit het thema muziek bij elkaar."
  },
  {
    "id": "memory-met-woorden-muziekinstrumenten",
    "naam": "Memory met woorden: muziekinstrumenten",
    "icoon": "🎵",
    "uitleg": "Zoek de woorden uit het thema muziekinstrumenten bij elkaar."
  },
  {
    "id": "memory-met-woorden-planten",
    "naam": "Memory met woorden: planten",
    "icoon": "🌱",
    "uitleg": "Zoek de woorden uit het thema planten bij elkaar."
  },
  {
    "id": "memory-met-woorden-reizen",
    "naam": "Memory met woorden: reizen",
    "icoon": "🧠",
    "uitleg": "Zoek de woorden uit het thema reizen bij elkaar."
  },
  {
    "id": "memory-met-woorden-reptielen",
    "naam": "Memory met woorden: reptielen",
    "icoon": "🧠",
    "uitleg": "Zoek de woorden uit het thema reptielen bij elkaar."
  },
  {
    "id": "memory-met-woorden-schoolspullen",
    "naam": "Memory met woorden: schoolspullen",
    "icoon": "🎒",
    "uitleg": "Zoek de woorden uit het thema schoolspullen bij elkaar."
  },
  {
    "id": "memory-met-woorden-schoolvakken",
    "naam": "Memory met woorden: schoolvakken",
    "icoon": "🧠",
    "uitleg": "Zoek de woorden uit het thema schoolvakken bij elkaar."
  },
  {
    "id": "memory-met-woorden-sport",
    "naam": "Memory met woorden: sport",
    "icoon": "⚽",
    "uitleg": "Zoek de woorden uit het thema sport bij elkaar."
  },
  {
    "id": "memory-met-woorden-sprookjes",
    "naam": "Memory met woorden: sprookjes",
    "icoon": "🧠",
    "uitleg": "Zoek de woorden uit het thema sprookjes bij elkaar."
  },
  {
    "id": "memory-met-woorden-techniek",
    "naam": "Memory met woorden: techniek",
    "icoon": "🔧",
    "uitleg": "Zoek de woorden uit het thema techniek bij elkaar."
  },
  {
    "id": "memory-met-woorden-vervoer",
    "naam": "Memory met woorden: vervoer",
    "icoon": "🚌",
    "uitleg": "Zoek de woorden uit het thema vervoer bij elkaar."
  },
  {
    "id": "memory-met-woorden-vissen",
    "naam": "Memory met woorden: vissen",
    "icoon": "🧠",
    "uitleg": "Zoek de woorden uit het thema vissen bij elkaar."
  },
  {
    "id": "memory-met-woorden-vogels",
    "naam": "Memory met woorden: vogels",
    "icoon": "🐦",
    "uitleg": "Zoek de woorden uit het thema vogels bij elkaar."
  },
  {
    "id": "memory-met-woorden-watersport",
    "naam": "Memory met woorden: watersport",
    "icoon": "🧠",
    "uitleg": "Zoek de woorden uit het thema watersport bij elkaar."
  },
  {
    "id": "memory-met-woorden-wintersport",
    "naam": "Memory met woorden: wintersport",
    "icoon": "❄️",
    "uitleg": "Zoek de woorden uit het thema wintersport bij elkaar."
  },
  {
    "id": "memory-met-woorden-de-boerderij",
    "naam": "Memory met woorden: de boerderij",
    "icoon": "🧠",
    "uitleg": "Zoek de woorden uit het thema de boerderij bij elkaar."
  },
  {
    "id": "memory-met-woorden-de-herfst",
    "naam": "Memory met woorden: de herfst",
    "icoon": "🍂",
    "uitleg": "Zoek de woorden uit het thema de herfst bij elkaar."
  },
  {
    "id": "memory-met-woorden-de-keuken",
    "naam": "Memory met woorden: de keuken",
    "icoon": "🍳",
    "uitleg": "Zoek de woorden uit het thema de keuken bij elkaar."
  },
  {
    "id": "memory-met-woorden-de-lente",
    "naam": "Memory met woorden: de lente",
    "icoon": "🌸",
    "uitleg": "Zoek de woorden uit het thema de lente bij elkaar."
  },
  {
    "id": "memory-met-woorden-de-ruimte",
    "naam": "Memory met woorden: de ruimte",
    "icoon": "🚀",
    "uitleg": "Zoek de woorden uit het thema de ruimte bij elkaar."
  },
  {
    "id": "memory-met-woorden-de-winter",
    "naam": "Memory met woorden: de winter",
    "icoon": "🧠",
    "uitleg": "Zoek de paren met dezelfde woorden bij elkaar."
  },
  {
    "id": "memory-met-woorden-de-zomer",
    "naam": "Memory met woorden: de zomer",
    "icoon": "🧠",
    "uitleg": "Zoek de paren met dezelfde woorden bij elkaar."
  },
  {
    "id": "memory-met-woorden-het-lichaam",
    "naam": "Memory met woorden: het lichaam",
    "icoon": "🖐️",
    "uitleg": "Zoek de woorden uit het thema het lichaam bij elkaar."
  },
  {
    "id": "memory-met-woorden-wilde-dieren",
    "naam": "Memory met woorden: wilde dieren",
    "icoon": "🦁",
    "uitleg": "Zoek de woorden uit het thema wilde dieren bij elkaar."
  },
  {
    "id": "memory-met-woorden-eten-en-drinken",
    "naam": "Memory met woorden: eten en drinken",
    "icoon": "🧠",
    "uitleg": "Zoek de woorden uit het thema eten en drinken bij elkaar."
  },
  {
    "id": "memory-met-woorden-feest-en-taart",
    "naam": "Memory met woorden: feest en taart",
    "icoon": "🧠",
    "uitleg": "Zoek de paren met dezelfde woorden bij elkaar."
  },
  {
    "id": "memory-met-woorden-film-en-televisie",
    "naam": "Memory met woorden: film en televisie",
    "icoon": "🎬",
    "uitleg": "Zoek de woorden uit het thema film en televisie bij elkaar."
  },
  {
    "id": "memory-met-woorden-huis-en-tuin",
    "naam": "Memory met woorden: huis en tuin",
    "icoon": "🏡",
    "uitleg": "Zoek de woorden uit het thema huis en tuin bij elkaar."
  },
  {
    "id": "memory-met-woorden-kleuren-en-vormen",
    "naam": "Memory met woorden: kleuren en vormen",
    "icoon": "🎨",
    "uitleg": "Zoek de woorden uit het thema kleuren en vormen bij elkaar."
  },
  {
    "id": "memory-met-woorden-provincies-en-steden",
    "naam": "Memory met woorden: provincies en steden",
    "icoon": "🗺️",
    "uitleg": "Zoek de woorden uit het thema provincies en steden bij elkaar."
  },
  {
    "id": "memory-met-woorden-weer-en-seizoenen",
    "naam": "Memory met woorden: weer en seizoenen",
    "icoon": "⛅",
    "uitleg": "Zoek de woorden uit het thema weer en seizoenen bij elkaar."
  },
  {
    "id": "memory-met-woorden-bij-ons-in-nederland",
    "naam": "Memory met woorden: bij ons in Nederland",
    "icoon": "🧠",
    "uitleg": "Zoek de woorden uit het thema bij ons in Nederland bij elkaar."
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
