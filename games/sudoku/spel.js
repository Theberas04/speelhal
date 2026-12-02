// Sudoku -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "sudoku-10x10",
    "naam": "Sudoku 10×10",
    "icoon": "🧮",
    "uitleg": "Tien bij tien."
  },
  {
    "id": "sudoku-18x18",
    "naam": "Sudoku 18×18",
    "icoon": "🔢",
    "uitleg": "Voor wie nooit genoeg heeft."
  },
  {
    "id": "sudoku-5x5",
    "naam": "Sudoku 5×5",
    "icoon": "🧩",
    "uitleg": "Vijf bij vijf met blokken van 2 en 3."
  },
  {
    "id": "sudoku-7x7",
    "naam": "Sudoku 7×7",
    "icoon": "🧩",
    "uitleg": "Zeven bij zeven, blokken van 3 en 4."
  },
  {
    "id": "sudoku-8x8",
    "naam": "Sudoku 8×8",
    "icoon": "🧩",
    "uitleg": "Acht bij acht met blokken van 2×4."
  },
  {
    "id": "sudoku-12x12-2",
    "naam": "Sudoku 12x12",
    "icoon": "🧩",
    "uitleg": "Sudoku-variant: twaalf vakjes breed met blokken van 3 bij 4."
  },
  {
    "id": "sudoku-met-kleuren",
    "naam": "Sudoku met kleuren",
    "icoon": "🎨",
    "uitleg": "Kleurvlakken die je moet vullen."
  },
  {
    "id": "sudoku-met-symbolen",
    "naam": "Sudoku met symbolen",
    "icoon": "🧩",
    "uitleg": "Sudoku-variant: in plaats van cijfers staan er vormen in het rooster."
  },
  {
    "id": "sudoku-met-tips",
    "naam": "Sudoku met tips",
    "icoon": "💡",
    "uitleg": "Het spel wijst de volgende logische stap aan."
  },
  {
    "id": "sudoku-16x16-met-letters",
    "naam": "Sudoku 16x16 met letters",
    "icoon": "🧩",
    "uitleg": "Sudoku-variant: een groot rooster met hexadecimale letters."
  },
  {
    "id": "sudoku-met-letters-2",
    "naam": "Sudoku met letters",
    "icoon": "🔠",
    "uitleg": "A tot en met I in plaats van cijfers."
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
