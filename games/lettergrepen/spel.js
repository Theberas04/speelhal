// Lettergrepen -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "lettergrepen-scheiden",
    "naam": "Lettergrepen scheiden",
    "icoon": "🧱",
    "uitleg": "Hoe verdeel je het woord? Kies de juiste splitsing."
  },
  {
    "id": "lettergrepen-tellen",
    "naam": "Lettergrepen tellen",
    "icoon": "🔤",
    "uitleg": "Hoeveel lettergrepen heeft het woord?"
  },
  {
    "id": "lettergrepen-autosport",
    "naam": "Lettergrepen: autosport",
    "icoon": "✂️",
    "uitleg": "Tik woorden uit autosport in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-balsporten",
    "naam": "Lettergrepen: balsporten",
    "icoon": "🧱",
    "uitleg": "Tik woorden uit balsporten in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-beroepen",
    "naam": "Lettergrepen: beroepen",
    "icoon": "✂️",
    "uitleg": "Tik woorden uit beroepen in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-boerderijdieren",
    "naam": "Lettergrepen: boerderijdieren",
    "icoon": "✂",
    "uitleg": "Tik woorden uit boerderijdieren in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-buitenspelen",
    "naam": "Lettergrepen: buitenspelen",
    "icoon": "🔠",
    "uitleg": "Tik tussen de letters om elk woord in de juiste lettergrepen te splitsen."
  },
  {
    "id": "lettergrepen-dieren",
    "naam": "Lettergrepen: dieren",
    "icoon": "🔤",
    "uitleg": "Tik woorden uit dieren in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-feestdagen",
    "naam": "Lettergrepen: feestdagen",
    "icoon": "✂️",
    "uitleg": "Tik woorden uit feestdagen in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-geld",
    "naam": "Lettergrepen: geld",
    "icoon": "🔤",
    "uitleg": "Tik woorden uit geld in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-geschiedenis",
    "naam": "Lettergrepen: geschiedenis",
    "icoon": "🔤",
    "uitleg": "Tik woorden uit geschiedenis in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-gevoelens",
    "naam": "Lettergrepen: gevoelens",
    "icoon": "✂️",
    "uitleg": "Tik woorden uit gevoelens in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-huisdieren",
    "naam": "Lettergrepen: huisdieren",
    "icoon": "✂️",
    "uitleg": "Tik woorden uit huisdieren in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-insecten",
    "naam": "Lettergrepen: insecten",
    "icoon": "🔤",
    "uitleg": "Tik woorden uit insecten in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-kleding",
    "naam": "Lettergrepen: kleding",
    "icoon": "🧱",
    "uitleg": "Tik de lettergrepen van kledingwoorden in de juiste volgorde."
  },
  {
    "id": "lettergrepen-kunst",
    "naam": "Lettergrepen: kunst",
    "icoon": "✂️",
    "uitleg": "Tik woorden uit kunst in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-landen",
    "naam": "Lettergrepen: landen",
    "icoon": "🗣️",
    "uitleg": "Tik woorden uit landen in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-muziek",
    "naam": "Lettergrepen: muziek",
    "icoon": "✂️",
    "uitleg": "Tik woorden uit muziek in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-muziekinstrumenten",
    "naam": "Lettergrepen: muziekinstrumenten",
    "icoon": "🔡",
    "uitleg": "Tik woorden uit muziekinstrumenten in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-planten",
    "naam": "Lettergrepen: planten",
    "icoon": "🔤",
    "uitleg": "Tik woorden uit planten in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-reizen",
    "naam": "Lettergrepen: reizen",
    "icoon": "🔤",
    "uitleg": "Tik woorden uit reizen in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-reptielen",
    "naam": "Lettergrepen: reptielen",
    "icoon": "✂️",
    "uitleg": "Tik woorden uit reptielen in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-schoolspullen",
    "naam": "Lettergrepen: schoolspullen",
    "icoon": "🧩",
    "uitleg": "Tik woorden uit schoolspullen in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-schoolvakken",
    "naam": "Lettergrepen: schoolvakken",
    "icoon": "🧩",
    "uitleg": "Tik woorden uit schoolvakken in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-sport",
    "naam": "Lettergrepen: sport",
    "icoon": "🧱",
    "uitleg": "Tik woorden uit sport in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-sprookjes",
    "naam": "Lettergrepen: sprookjes",
    "icoon": "🔤",
    "uitleg": "Tik woorden uit sprookjes in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-techniek",
    "naam": "Lettergrepen: techniek",
    "icoon": "🔤",
    "uitleg": "Tik woorden uit techniek in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-vervoer",
    "naam": "Lettergrepen: vervoer",
    "icoon": "🔡",
    "uitleg": "Tik woorden uit vervoer in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-vissen",
    "naam": "Lettergrepen: vissen",
    "icoon": "🔤",
    "uitleg": "Tik woorden uit vissen in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-vogels",
    "naam": "Lettergrepen: vogels",
    "icoon": "🔤",
    "uitleg": "Tik woorden uit vogels in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-watersport",
    "naam": "Lettergrepen: watersport",
    "icoon": "✂️",
    "uitleg": "Tik woorden uit watersport in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-wintersport",
    "naam": "Lettergrepen: wintersport",
    "icoon": "🔡",
    "uitleg": "Tik woorden uit wintersport in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-zeedieren",
    "naam": "Lettergrepen: zeedieren",
    "icoon": "✂️",
    "uitleg": "Tik woorden uit zeedieren in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-de-boerderij",
    "naam": "Lettergrepen: de boerderij",
    "icoon": "🔤",
    "uitleg": "Tik woorden uit de boerderij in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-de-herfst",
    "naam": "Lettergrepen: de herfst",
    "icoon": "🔠",
    "uitleg": "Tik woorden uit de herfst in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-de-keuken",
    "naam": "Lettergrepen: de keuken",
    "icoon": "🔠",
    "uitleg": "Tik tussen de letters om elk woord in de juiste lettergrepen te splitsen."
  },
  {
    "id": "lettergrepen-de-lente",
    "naam": "Lettergrepen: de lente",
    "icoon": "✂️",
    "uitleg": "Tik woorden uit de lente in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-de-ruimte",
    "naam": "Lettergrepen: de ruimte",
    "icoon": "🔠",
    "uitleg": "Tik tussen de letters om elk woord in de juiste lettergrepen te splitsen."
  },
  {
    "id": "lettergrepen-de-winter",
    "naam": "Lettergrepen: de winter",
    "icoon": "🔠",
    "uitleg": "Tik woorden uit de winter in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-de-zomer",
    "naam": "Lettergrepen: de zomer",
    "icoon": "🧱",
    "uitleg": "Tik woorden uit de zomer in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-het-lichaam",
    "naam": "Lettergrepen: het lichaam",
    "icoon": "✂️",
    "uitleg": "Tik woorden uit het lichaam in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-wilde-dieren",
    "naam": "Lettergrepen: wilde dieren",
    "icoon": "✂",
    "uitleg": "Tik woorden uit wilde dieren in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-eten-en-drinken",
    "naam": "Lettergrepen: eten en drinken",
    "icoon": "🔤",
    "uitleg": "Tik woorden uit eten en drinken in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-feest-en-taart",
    "naam": "Lettergrepen: feest en taart",
    "icoon": "🧱",
    "uitleg": "Tik woorden uit feest en taart in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-film-en-televisie",
    "naam": "Lettergrepen: film en televisie",
    "icoon": "🔤",
    "uitleg": "Tik woorden uit film en televisie in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-huis-en-tuin",
    "naam": "Lettergrepen: huis en tuin",
    "icoon": "🧩",
    "uitleg": "Tik woorden uit huis en tuin in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-kleuren-en-vormen",
    "naam": "Lettergrepen: kleuren en vormen",
    "icoon": "🔤",
    "uitleg": "Tik woorden uit kleuren en vormen in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-provincies-en-steden",
    "naam": "Lettergrepen: provincies en steden",
    "icoon": "✂",
    "uitleg": "Tik woorden uit provincies en steden in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-weer-en-seizoenen",
    "naam": "Lettergrepen: weer en seizoenen",
    "icoon": "✂",
    "uitleg": "Tik woorden uit weer en seizoenen in de juiste lettergrepen."
  },
  {
    "id": "lettergrepen-bij-ons-in-nederland",
    "naam": "Lettergrepen: bij ons in Nederland",
    "icoon": "✂",
    "uitleg": "Tik woorden uit bij ons in Nederland in de juiste lettergrepen."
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
