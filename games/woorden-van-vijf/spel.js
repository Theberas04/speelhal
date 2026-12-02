// Woorden van vijf -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "woorden-van-vijf-letters-autosport",
    "naam": "Woorden van vijf letters: autosport",
    "icoon": "5️⃣",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema autosport."
  },
  {
    "id": "woorden-van-vijf-letters-balsporten",
    "naam": "Woorden van vijf letters: balsporten",
    "icoon": "🔠",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema balsporten."
  },
  {
    "id": "woorden-van-vijf-letters-beroepen",
    "naam": "Woorden van vijf letters: beroepen",
    "icoon": "5️⃣",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema beroepen."
  },
  {
    "id": "woorden-van-vijf-letters-boerderijdieren",
    "naam": "Woorden van vijf letters: boerderijdieren",
    "icoon": "5️⃣",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema boerderijdieren."
  },
  {
    "id": "woorden-van-vijf-letters-buitenspelen",
    "naam": "Woorden van vijf letters: buitenspelen",
    "icoon": "🖐️",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema buitenspelen."
  },
  {
    "id": "woorden-van-vijf-letters-dieren",
    "naam": "Woorden van vijf letters: dieren",
    "icoon": "5️⃣",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema dieren."
  },
  {
    "id": "woorden-van-vijf-letters-feestdagen",
    "naam": "Woorden van vijf letters: feestdagen",
    "icoon": "5️⃣",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema feestdagen."
  },
  {
    "id": "woorden-van-vijf-letters-geld",
    "naam": "Woorden van vijf letters: geld",
    "icoon": "🔤",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema geld."
  },
  {
    "id": "woorden-van-vijf-letters-geschiedenis",
    "naam": "Woorden van vijf letters: geschiedenis",
    "icoon": "🖐️",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema geschiedenis."
  },
  {
    "id": "woorden-van-vijf-letters-gevoelens",
    "naam": "Woorden van vijf letters: gevoelens",
    "icoon": "🔡",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema gevoelens."
  },
  {
    "id": "woorden-van-vijf-letters-huisdieren",
    "naam": "Woorden van vijf letters: huisdieren",
    "icoon": "🔡",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema huisdieren."
  },
  {
    "id": "woorden-van-vijf-letters-insecten",
    "naam": "Woorden van vijf letters: insecten",
    "icoon": "5️⃣",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema insecten."
  },
  {
    "id": "woorden-van-vijf-letters-kleding",
    "naam": "Woorden van vijf letters: kleding",
    "icoon": "🖐️",
    "uitleg": "Maak zoveel mogelijk kledingwoorden van vijf letters."
  },
  {
    "id": "woorden-van-vijf-letters-kunst",
    "naam": "Woorden van vijf letters: kunst",
    "icoon": "🔡",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema kunst."
  },
  {
    "id": "woorden-van-vijf-letters-landen",
    "naam": "Woorden van vijf letters: landen",
    "icoon": "🔤",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema landen."
  },
  {
    "id": "woorden-van-vijf-letters-muziek",
    "naam": "Woorden van vijf letters: muziek",
    "icoon": "🎵",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema muziek."
  },
  {
    "id": "woorden-van-vijf-letters-muziekinstrumenten",
    "naam": "Woorden van vijf letters: muziekinstrumenten",
    "icoon": "🖐️",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema muziekinstrumenten."
  },
  {
    "id": "woorden-van-vijf-letters-planten",
    "naam": "Woorden van vijf letters: planten",
    "icoon": "5️⃣",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema planten."
  },
  {
    "id": "woorden-van-vijf-letters-reizen",
    "naam": "Woorden van vijf letters: reizen",
    "icoon": "🔤",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema reizen."
  },
  {
    "id": "woorden-van-vijf-letters-reptielen",
    "naam": "Woorden van vijf letters: reptielen",
    "icoon": "5️⃣",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema reptielen."
  },
  {
    "id": "woorden-van-vijf-letters-schoolspullen",
    "naam": "Woorden van vijf letters: schoolspullen",
    "icoon": "⭐",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema schoolspullen."
  },
  {
    "id": "woorden-van-vijf-letters-schoolvakken",
    "naam": "Woorden van vijf letters: schoolvakken",
    "icoon": "⭐",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema schoolvakken."
  },
  {
    "id": "woorden-van-vijf-letters-sport",
    "naam": "Woorden van vijf letters: sport",
    "icoon": "🔠",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema sport."
  },
  {
    "id": "woorden-van-vijf-letters-sprookjes",
    "naam": "Woorden van vijf letters: sprookjes",
    "icoon": "🔤",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema sprookjes."
  },
  {
    "id": "woorden-van-vijf-letters-techniek",
    "naam": "Woorden van vijf letters: techniek",
    "icoon": "🔤",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema techniek."
  },
  {
    "id": "woorden-van-vijf-letters-vervoer",
    "naam": "Woorden van vijf letters: vervoer",
    "icoon": "🔤",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema vervoer."
  },
  {
    "id": "woorden-van-vijf-letters-vissen",
    "naam": "Woorden van vijf letters: vissen",
    "icoon": "5️⃣",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema vissen."
  },
  {
    "id": "woorden-van-vijf-letters-vogels",
    "naam": "Woorden van vijf letters: vogels",
    "icoon": "5️⃣",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema vogels."
  },
  {
    "id": "woorden-van-vijf-letters-watersport",
    "naam": "Woorden van vijf letters: watersport",
    "icoon": "5️⃣",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema watersport."
  },
  {
    "id": "woorden-van-vijf-letters-wintersport",
    "naam": "Woorden van vijf letters: wintersport",
    "icoon": "🖐️",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema wintersport."
  },
  {
    "id": "woorden-van-vijf-letters-de-boerderij",
    "naam": "Woorden van vijf letters: de boerderij",
    "icoon": "🔡",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema de boerderij."
  },
  {
    "id": "woorden-van-vijf-letters-de-herfst",
    "naam": "Woorden van vijf letters: de herfst",
    "icoon": "🔡",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema de herfst."
  },
  {
    "id": "woorden-van-vijf-letters-de-keuken",
    "naam": "Woorden van vijf letters: de keuken",
    "icoon": "5",
    "uitleg": "Maak vijfletterwoorden uit het thema de keuken."
  },
  {
    "id": "woorden-van-vijf-letters-de-lente",
    "naam": "Woorden van vijf letters: de lente",
    "icoon": "🔡",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema de lente."
  },
  {
    "id": "woorden-van-vijf-letters-de-ruimte",
    "naam": "Woorden van vijf letters: de ruimte",
    "icoon": "5",
    "uitleg": "Maak vijfletterwoorden uit het thema de ruimte."
  },
  {
    "id": "woorden-van-vijf-letters-de-winter",
    "naam": "Woorden van vijf letters: de winter",
    "icoon": "5️⃣",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema de winter."
  },
  {
    "id": "woorden-van-vijf-letters-de-zomer",
    "naam": "Woorden van vijf letters: de zomer",
    "icoon": "5️⃣",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema de zomer."
  },
  {
    "id": "woorden-van-vijf-letters-het-lichaam",
    "naam": "Woorden van vijf letters: het lichaam",
    "icoon": "🖐️",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema het lichaam."
  },
  {
    "id": "woorden-van-vijf-letters-wilde-dieren",
    "naam": "Woorden van vijf letters: wilde dieren",
    "icoon": "5️⃣",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema wilde dieren."
  },
  {
    "id": "woorden-van-vijf-letters-eten-en-drinken",
    "naam": "Woorden van vijf letters: eten en drinken",
    "icoon": "5️⃣",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema eten en drinken."
  },
  {
    "id": "woorden-van-vijf-letters-feest-en-taart",
    "naam": "Woorden van vijf letters: feest en taart",
    "icoon": "🔠",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema feest en taart."
  },
  {
    "id": "woorden-van-vijf-letters-film-en-televisie",
    "naam": "Woorden van vijf letters: film en televisie",
    "icoon": "🖐️",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema film en televisie."
  },
  {
    "id": "woorden-van-vijf-letters-huis-en-tuin",
    "naam": "Woorden van vijf letters: huis en tuin",
    "icoon": "✋",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema huis en tuin."
  },
  {
    "id": "woorden-van-vijf-letters-kleuren-en-vormen",
    "naam": "Woorden van vijf letters: kleuren en vormen",
    "icoon": "5️⃣",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema kleuren en vormen."
  },
  {
    "id": "woorden-van-vijf-letters-provincies-en-steden",
    "naam": "Woorden van vijf letters: provincies en steden",
    "icoon": "🎲",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema provincies en steden."
  },
  {
    "id": "woorden-van-vijf-letters-weer-en-seizoenen",
    "naam": "Woorden van vijf letters: weer en seizoenen",
    "icoon": "5️⃣",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema weer en seizoenen."
  },
  {
    "id": "woorden-van-vijf-letters-bij-ons-in-nederland",
    "naam": "Woorden van vijf letters: bij ons in Nederland",
    "icoon": "🎲",
    "uitleg": "Maak zoveel mogelijk woorden van vijf letters uit het thema bij ons in Nederland."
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
