// Woorden -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "dialectwoorden",
    "naam": "Dialectwoorden",
    "icoon": "🏡",
    "uitleg": "Wat betekent dit Brabantse woord?"
  },
  {
    "id": "dieren-in-spreekwoorden",
    "naam": "Dieren in spreekwoorden",
    "icoon": "🦁",
    "uitleg": "Welk dier hoort erin?"
  },
  {
    "id": "feestdagen-woorden",
    "naam": "Feestdagen: woorden",
    "icoon": "🎉",
    "uitleg": "Bij welke dag hoort het?"
  },
  {
    "id": "keuken-kookwoorden",
    "naam": "Keuken: kookwoorden",
    "icoon": "🍳",
    "uitleg": "Wat betekent het kookwoord?"
  },
  {
    "id": "leenwoorden-uit-het-engels",
    "naam": "Leenwoorden uit het Engels",
    "icoon": "🇬🇧",
    "uitleg": "Van 'computer' tot 'manager'."
  },
  {
    "id": "leenwoorden-uit-het-frans",
    "naam": "Leenwoorden uit het Frans",
    "icoon": "🇫🇷",
    "uitleg": "Herkomst raden."
  },
  {
    "id": "lidwoorden",
    "naam": "Lidwoorden",
    "icoon": "📖",
    "uitleg": "De of het? Kies het juiste lidwoord."
  },
  {
    "id": "spreekwoorden",
    "naam": "Spreekwoorden",
    "icoon": "💬",
    "uitleg": "Maak het spreekwoord af."
  },
  {
    "id": "spreekwoorden-maak-af",
    "naam": "Spreekwoorden: maak af",
    "icoon": "💬",
    "uitleg": "Het bekende vervolg."
  },
  {
    "id": "spreekwoorden-wat-betekent-het",
    "naam": "Spreekwoorden: wat betekent het?",
    "icoon": "🤔",
    "uitleg": "Kies de juiste uitleg."
  },
  {
    "id": "spreekwoorden-welk-dier",
    "naam": "Spreekwoorden: welk dier?",
    "icoon": "🐾",
    "uitleg": "Vul het dier in."
  },
  {
    "id": "verhaal-in-vijf-woorden",
    "naam": "Verhaal in vijf woorden",
    "icoon": "📝",
    "uitleg": "Vat de scène samen in vijf woorden."
  },
  {
    "id": "verkleinwoorden",
    "naam": "Verkleinwoorden",
    "icoon": "🐞",
    "uitleg": "Van huis naar huisje."
  },
  {
    "id": "verouderde-woorden",
    "naam": "Verouderde woorden",
    "icoon": "📜",
    "uitleg": "Wat betekende dit woord in 1900?"
  },
  {
    "id": "wonen-huiswoorden",
    "naam": "Wonen: huiswoorden",
    "icoon": "🏠",
    "uitleg": "Van zolder tot kelder. Wat hoort bij elkaar?"
  },
  {
    "id": "woorden-tellen",
    "naam": "Woorden tellen",
    "icoon": "🔢",
    "uitleg": "Hoeveel woorden zitten er in deze letterreeks?"
  },
  {
    "id": "wordle-met-moeilijke-woorden",
    "naam": "Woordraden met moeilijke woorden",
    "icoon": "🟨",
    "uitleg": "Zeldzame woorden."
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
