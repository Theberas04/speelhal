// Rijmwoorden -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "rijmwoorden-maken",
    "naam": "Rijmwoorden maken",
    "icoon": "🎵",
    "uitleg": "Hoeveel rijm vind je?"
  },
  {
    "id": "rijmwoorden-zoeken",
    "naam": "Rijmwoorden zoeken",
    "icoon": "🎶",
    "uitleg": "Hoeveel rijmwoorden vind je bij het doelwoord?"
  },
  {
    "id": "rijmwoorden-autosport",
    "naam": "Rijmwoorden: autosport",
    "icoon": "🎵",
    "uitleg": "Koppel woorden uit het thema autosport die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-balsporten",
    "naam": "Rijmwoorden: balsporten",
    "icoon": "🎵",
    "uitleg": "Koppel woorden uit het thema balsporten die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-beroepen",
    "naam": "Rijmwoorden: beroepen",
    "icoon": "🎵",
    "uitleg": "Koppel woorden uit het thema beroepen die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-boerderijdieren",
    "naam": "Rijmwoorden: boerderijdieren",
    "icoon": "🎵",
    "uitleg": "Koppel woorden uit het thema boerderijdieren die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-buitenspelen",
    "naam": "Rijmwoorden: buitenspelen",
    "icoon": "🎵",
    "uitleg": "Koppel elk woord uit het thema buitenspelen met een woord dat erop rijmt."
  },
  {
    "id": "rijmwoorden-dieren",
    "naam": "Rijmwoorden: dieren",
    "icoon": "🔤",
    "uitleg": "Koppel woorden uit het thema dieren die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-feestdagen",
    "naam": "Rijmwoorden: feestdagen",
    "icoon": "🎵",
    "uitleg": "Koppel woorden uit het thema feestdagen die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-geld",
    "naam": "Rijmwoorden: geld",
    "icoon": "🔤",
    "uitleg": "Koppel woorden uit het thema geld die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-geschiedenis",
    "naam": "Rijmwoorden: geschiedenis",
    "icoon": "🎵",
    "uitleg": "Koppel woorden uit het thema geschiedenis die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-gevoelens",
    "naam": "Rijmwoorden: gevoelens",
    "icoon": "🎵",
    "uitleg": "Koppel woorden uit het thema gevoelens die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-huisdieren",
    "naam": "Rijmwoorden: huisdieren",
    "icoon": "🎵",
    "uitleg": "Koppel woorden uit het thema huisdieren die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-insecten",
    "naam": "Rijmwoorden: insecten",
    "icoon": "🔤",
    "uitleg": "Koppel woorden uit het thema insecten die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-kleding",
    "naam": "Rijmwoorden: kleding",
    "icoon": "🎵",
    "uitleg": "Koppel elk kledingwoord aan een woord dat erop rijmt."
  },
  {
    "id": "rijmwoorden-kunst",
    "naam": "Rijmwoorden: kunst",
    "icoon": "🎵",
    "uitleg": "Koppel woorden uit het thema kunst die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-landen",
    "naam": "Rijmwoorden: landen",
    "icoon": "🎵",
    "uitleg": "Koppel woorden uit het thema landen die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-muziek",
    "naam": "Rijmwoorden: muziek",
    "icoon": "🔗",
    "uitleg": "Koppel woorden uit het thema muziek die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-muziekinstrumenten",
    "naam": "Rijmwoorden: muziekinstrumenten",
    "icoon": "🎶",
    "uitleg": "Koppel woorden uit het thema muziekinstrumenten die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-planten",
    "naam": "Rijmwoorden: planten",
    "icoon": "🎵",
    "uitleg": "Koppel woorden uit het thema planten die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-reizen",
    "naam": "Rijmwoorden: reizen",
    "icoon": "🔤",
    "uitleg": "Koppel woorden uit het thema reizen die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-reptielen",
    "naam": "Rijmwoorden: reptielen",
    "icoon": "🎵",
    "uitleg": "Koppel woorden uit het thema reptielen die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-schoolspullen",
    "naam": "Rijmwoorden: schoolspullen",
    "icoon": "🔁",
    "uitleg": "Koppel woorden uit het thema schoolspullen die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-schoolvakken",
    "naam": "Rijmwoorden: schoolvakken",
    "icoon": "🔁",
    "uitleg": "Koppel woorden uit het thema schoolvakken die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-sport",
    "naam": "Rijmwoorden: sport",
    "icoon": "🎵",
    "uitleg": "Koppel woorden uit het thema sport die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-sprookjes",
    "naam": "Rijmwoorden: sprookjes",
    "icoon": "🔤",
    "uitleg": "Koppel woorden uit het thema sprookjes die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-techniek",
    "naam": "Rijmwoorden: techniek",
    "icoon": "🔤",
    "uitleg": "Koppel woorden uit het thema techniek die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-vervoer",
    "naam": "Rijmwoorden: vervoer",
    "icoon": "🎶",
    "uitleg": "Koppel woorden uit het thema vervoer die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-vissen",
    "naam": "Rijmwoorden: vissen",
    "icoon": "🔤",
    "uitleg": "Koppel woorden uit het thema vissen die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-vogels",
    "naam": "Rijmwoorden: vogels",
    "icoon": "🔤",
    "uitleg": "Koppel woorden uit het thema vogels die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-watersport",
    "naam": "Rijmwoorden: watersport",
    "icoon": "🎵",
    "uitleg": "Koppel woorden uit het thema watersport die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-wintersport",
    "naam": "Rijmwoorden: wintersport",
    "icoon": "🎶",
    "uitleg": "Koppel woorden uit het thema wintersport die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-zeedieren",
    "naam": "Rijmwoorden: zeedieren",
    "icoon": "🎵",
    "uitleg": "Koppel woorden uit het thema zeedieren die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-de-boerderij",
    "naam": "Rijmwoorden: de boerderij",
    "icoon": "🎵",
    "uitleg": "Koppel woorden uit het thema de boerderij die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-de-herfst",
    "naam": "Rijmwoorden: de herfst",
    "icoon": "🎵",
    "uitleg": "Koppel woorden uit het thema de herfst die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-de-keuken",
    "naam": "Rijmwoorden: de keuken",
    "icoon": "🎵",
    "uitleg": "Koppel elk woord uit het thema de keuken met een woord dat erop rijmt."
  },
  {
    "id": "rijmwoorden-de-lente",
    "naam": "Rijmwoorden: de lente",
    "icoon": "🎵",
    "uitleg": "Koppel woorden uit het thema de lente die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-de-ruimte",
    "naam": "Rijmwoorden: de ruimte",
    "icoon": "🎵",
    "uitleg": "Koppel elk woord uit het thema de ruimte met een woord dat erop rijmt."
  },
  {
    "id": "rijmwoorden-de-winter",
    "naam": "Rijmwoorden: de winter",
    "icoon": "🎵",
    "uitleg": "Koppel woorden uit het thema de winter die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-de-zomer",
    "naam": "Rijmwoorden: de zomer",
    "icoon": "🎵",
    "uitleg": "Koppel woorden uit het thema de zomer die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-het-lichaam",
    "naam": "Rijmwoorden: het lichaam",
    "icoon": "🎵",
    "uitleg": "Koppel woorden uit het thema het lichaam die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-wilde-dieren",
    "naam": "Rijmwoorden: wilde dieren",
    "icoon": "🎵",
    "uitleg": "Koppel woorden uit het thema wilde dieren die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-eten-en-drinken",
    "naam": "Rijmwoorden: eten en drinken",
    "icoon": "🎵",
    "uitleg": "Koppel woorden uit het thema eten en drinken die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-feest-en-taart",
    "naam": "Rijmwoorden: feest en taart",
    "icoon": "🎵",
    "uitleg": "Koppel woorden uit het thema feest en taart die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-film-en-televisie",
    "naam": "Rijmwoorden: film en televisie",
    "icoon": "🎵",
    "uitleg": "Koppel woorden uit het thema film en televisie die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-huis-en-tuin",
    "naam": "Rijmwoorden: huis en tuin",
    "icoon": "🎶",
    "uitleg": "Koppel woorden uit het thema huis en tuin die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-kleuren-en-vormen",
    "naam": "Rijmwoorden: kleuren en vormen",
    "icoon": "🔤",
    "uitleg": "Koppel woorden uit het thema kleuren en vormen die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-provincies-en-steden",
    "naam": "Rijmwoorden: provincies en steden",
    "icoon": "🎵",
    "uitleg": "Koppel woorden uit het thema provincies en steden die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-weer-en-seizoenen",
    "naam": "Rijmwoorden: weer en seizoenen",
    "icoon": "🎵",
    "uitleg": "Koppel woorden uit het thema weer en seizoenen die op elkaar rijmen."
  },
  {
    "id": "rijmwoorden-bij-ons-in-nederland",
    "naam": "Rijmwoorden: bij ons in Nederland",
    "icoon": "🎵",
    "uitleg": "Koppel woorden uit het thema bij ons in Nederland die op elkaar rijmen."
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
