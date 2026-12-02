// Bingo -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "bingo-met-sommen",
    "naam": "Bingo met sommen",
    "icoon": "🎫",
    "uitleg": "Reken goed en maak een rij vol."
  },
  {
    "id": "dobbelbingo",
    "naam": "Dobbelbingo",
    "icoon": "🎲",
    "uitleg": "Dobbelspel: dobbelbingo -- gooi en scoor."
  },
  {
    "id": "vermenigvuldigingsbingo",
    "naam": "Vermenigvuldigingsbingo",
    "icoon": "🔢",
    "uitleg": "Streep de juiste uitkomsten af."
  },
  {
    "id": "bingo-autosport",
    "naam": "Bingo: autosport",
    "icoon": "🎟️",
    "uitleg": "Speel bingo met woorden uit het thema autosport."
  },
  {
    "id": "bingo-balsporten",
    "naam": "Bingo: balsporten",
    "icoon": "🎱",
    "uitleg": "Speel bingo met woorden uit het thema balsporten."
  },
  {
    "id": "bingo-beroepen",
    "naam": "Bingo: beroepen",
    "icoon": "🎟️",
    "uitleg": "Speel bingo met woorden uit het thema beroepen."
  },
  {
    "id": "bingo-boerderijdieren",
    "naam": "Bingo: boerderijdieren",
    "icoon": "🎱",
    "uitleg": "Speel bingo met woorden uit het thema boerderijdieren."
  },
  {
    "id": "bingo-buitenspelen",
    "naam": "Bingo: buitenspelen",
    "icoon": "🎯",
    "uitleg": "Speel bingo met woorden uit het thema buitenspelen."
  },
  {
    "id": "bingo-dieren",
    "naam": "Bingo: dieren",
    "icoon": "🎱",
    "uitleg": "Speel bingo met woorden uit het thema dieren."
  },
  {
    "id": "bingo-feestdagen",
    "naam": "Bingo: feestdagen",
    "icoon": "🎟️",
    "uitleg": "Speel bingo met woorden uit het thema feestdagen."
  },
  {
    "id": "bingo-geld",
    "naam": "Bingo: geld",
    "icoon": "🎱",
    "uitleg": "Speel bingo met woorden uit het thema geld."
  },
  {
    "id": "bingo-geschiedenis",
    "naam": "Bingo: geschiedenis",
    "icoon": "🎯",
    "uitleg": "Speel bingo met woorden uit het thema geschiedenis."
  },
  {
    "id": "bingo-gevoelens",
    "naam": "Bingo: gevoelens",
    "icoon": "🎱",
    "uitleg": "Speel bingo met woorden uit het thema gevoelens."
  },
  {
    "id": "bingo-huisdieren",
    "naam": "Bingo: huisdieren",
    "icoon": "🎱",
    "uitleg": "Speel bingo met woorden uit het thema huisdieren."
  },
  {
    "id": "bingo-insecten",
    "naam": "Bingo: insecten",
    "icoon": "🎱",
    "uitleg": "Speel bingo met woorden uit het thema insecten."
  },
  {
    "id": "bingo-kleding",
    "naam": "Bingo: kleding",
    "icoon": "🎟️",
    "uitleg": "Speel bingo met kledingwoorden; maak een rij vol."
  },
  {
    "id": "bingo-kunst",
    "naam": "Bingo: kunst",
    "icoon": "🎱",
    "uitleg": "Speel bingo met woorden uit het thema kunst."
  },
  {
    "id": "bingo-landen",
    "naam": "Bingo: landen",
    "icoon": "🎫",
    "uitleg": "Speel bingo met woorden uit het thema landen."
  },
  {
    "id": "bingo-muziek",
    "naam": "Bingo: muziek",
    "icoon": "🎵",
    "uitleg": "Speel bingo met woorden uit het thema muziek."
  },
  {
    "id": "bingo-muziekinstrumenten",
    "naam": "Bingo: muziekinstrumenten",
    "icoon": "🎯",
    "uitleg": "Speel bingo met woorden uit het thema muziekinstrumenten."
  },
  {
    "id": "bingo-planten",
    "naam": "Bingo: planten",
    "icoon": "🎟️",
    "uitleg": "Speel bingo met woorden uit het thema planten."
  },
  {
    "id": "bingo-reizen",
    "naam": "Bingo: reizen",
    "icoon": "🔤",
    "uitleg": "Speel bingo met woorden uit het thema reizen."
  },
  {
    "id": "bingo-reptielen",
    "naam": "Bingo: reptielen",
    "icoon": "🎱",
    "uitleg": "Speel bingo met woorden uit het thema reptielen."
  },
  {
    "id": "bingo-schoolspullen",
    "naam": "Bingo: schoolspullen",
    "icoon": "🎱",
    "uitleg": "Speel bingo met woorden uit het thema schoolspullen."
  },
  {
    "id": "bingo-schoolvakken",
    "naam": "Bingo: schoolvakken",
    "icoon": "🎱",
    "uitleg": "Speel bingo met woorden uit het thema schoolvakken."
  },
  {
    "id": "bingo-sport",
    "naam": "Bingo: sport",
    "icoon": "🎱",
    "uitleg": "Speel bingo met woorden uit het thema sport."
  },
  {
    "id": "bingo-sprookjes",
    "naam": "Bingo: sprookjes",
    "icoon": "🔤",
    "uitleg": "Speel bingo met woorden uit het thema sprookjes."
  },
  {
    "id": "bingo-techniek",
    "naam": "Bingo: techniek",
    "icoon": "🎱",
    "uitleg": "Speel bingo met woorden uit het thema techniek."
  },
  {
    "id": "bingo-vervoer",
    "naam": "Bingo: vervoer",
    "icoon": "🎟️",
    "uitleg": "Speel bingo met woorden uit het thema vervoer."
  },
  {
    "id": "bingo-vissen",
    "naam": "Bingo: vissen",
    "icoon": "🎱",
    "uitleg": "Speel bingo met woorden uit het thema vissen."
  },
  {
    "id": "bingo-vogels",
    "naam": "Bingo: vogels",
    "icoon": "🎱",
    "uitleg": "Speel bingo met woorden uit het thema vogels."
  },
  {
    "id": "bingo-watersport",
    "naam": "Bingo: watersport",
    "icoon": "🎟️",
    "uitleg": "Speel bingo met woorden uit het thema watersport."
  },
  {
    "id": "bingo-wintersport",
    "naam": "Bingo: wintersport",
    "icoon": "🎯",
    "uitleg": "Speel bingo met woorden uit het thema wintersport."
  },
  {
    "id": "bingo-zeedieren",
    "naam": "Bingo: zeedieren",
    "icoon": "🎱",
    "uitleg": "Speel bingo met woorden uit het thema zeedieren."
  },
  {
    "id": "bingo-de-boerderij",
    "naam": "Bingo: de boerderij",
    "icoon": "🎱",
    "uitleg": "Speel bingo met woorden uit het thema de boerderij."
  },
  {
    "id": "bingo-de-herfst",
    "naam": "Bingo: de herfst",
    "icoon": "🎱",
    "uitleg": "Speel bingo met woorden uit het thema de herfst."
  },
  {
    "id": "bingo-de-keuken",
    "naam": "Bingo: de keuken",
    "icoon": "🎫",
    "uitleg": "Roep woorden en streep ze af op je kaart. Een volle rij is bingo."
  },
  {
    "id": "bingo-de-lente",
    "naam": "Bingo: de lente",
    "icoon": "🎱",
    "uitleg": "Speel bingo met woorden uit het thema de lente."
  },
  {
    "id": "bingo-de-ruimte",
    "naam": "Bingo: de ruimte",
    "icoon": "🎫",
    "uitleg": "Roep woorden en streep ze af op je kaart. Een volle rij is bingo."
  },
  {
    "id": "bingo-de-winter",
    "naam": "Bingo: de winter",
    "icoon": "🎟️",
    "uitleg": "Speel bingo met woorden uit het thema de winter."
  },
  {
    "id": "bingo-de-zomer",
    "naam": "Bingo: de zomer",
    "icoon": "🎟️",
    "uitleg": "Speel bingo met woorden uit het thema de zomer."
  },
  {
    "id": "bingo-het-lichaam",
    "naam": "Bingo: het lichaam",
    "icoon": "🎱",
    "uitleg": "Speel bingo met woorden uit het thema het lichaam."
  },
  {
    "id": "bingo-wilde-dieren",
    "naam": "Bingo: wilde dieren",
    "icoon": "🎱",
    "uitleg": "Speel bingo met woorden uit het thema wilde dieren."
  },
  {
    "id": "bingo-eten-en-drinken",
    "naam": "Bingo: eten en drinken",
    "icoon": "🎟️",
    "uitleg": "Speel bingo met woorden uit het thema eten en drinken."
  },
  {
    "id": "bingo-feest-en-taart",
    "naam": "Bingo: feest en taart",
    "icoon": "🎱",
    "uitleg": "Speel bingo met woorden uit het thema feest en taart."
  },
  {
    "id": "bingo-film-en-televisie",
    "naam": "Bingo: film en televisie",
    "icoon": "🎯",
    "uitleg": "Speel bingo met woorden uit het thema film en televisie."
  },
  {
    "id": "bingo-huis-en-tuin",
    "naam": "Bingo: huis en tuin",
    "icoon": "🎱",
    "uitleg": "Speel bingo met woorden uit het thema huis en tuin."
  },
  {
    "id": "bingo-kleuren-en-vormen",
    "naam": "Bingo: kleuren en vormen",
    "icoon": "🎟️",
    "uitleg": "Speel bingo met woorden uit het thema kleuren en vormen."
  },
  {
    "id": "bingo-provincies-en-steden",
    "naam": "Bingo: provincies en steden",
    "icoon": "🎱",
    "uitleg": "Speel bingo met woorden uit het thema provincies en steden."
  },
  {
    "id": "bingo-weer-en-seizoenen",
    "naam": "Bingo: weer en seizoenen",
    "icoon": "🎱",
    "uitleg": "Speel bingo met woorden uit het thema weer en seizoenen."
  },
  {
    "id": "bingo-bij-ons-in-nederland",
    "naam": "Bingo: bij ons in Nederland",
    "icoon": "🎱",
    "uitleg": "Speel bingo met woorden uit het thema bij ons in Nederland."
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
