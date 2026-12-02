// Schuifpuzzel -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "schuifpuzzel-met-plaatje",
    "naam": "Schuifpuzzel met plaatje",
    "icoon": "🎲",
    "uitleg": "De tegels vormen samen een tekening."
  },
  {
    "id": "schuifpuzzel-met-tekens",
    "naam": "Schuifpuzzel met tekens",
    "icoon": "🔤",
    "uitleg": "Cijfers en letters door elkaar."
  },
  {
    "id": "schuifpuzzel-basis",
    "naam": "Schuifpuzzel",
    "icoon": "🧩",
    "uitleg": "Schuif de tegels tot de cijfers van 1 tot 15 op hun plek staan. Rechtsonder blijft leeg."
  },
  {
    "id": "schuifpuzzel-3x3",
    "naam": "Schuifpuzzel 3x3",
    "icoon": "🧩",
    "uitleg": "Schuif de vakjes in de goede volgorde in een rooster van 3 bij 3."
  },
  {
    "id": "schuifpuzzel-4x4",
    "naam": "Schuifpuzzel 4x4",
    "icoon": "🧩",
    "uitleg": "Schuif de vakjes in de goede volgorde in een rooster van 4 bij 4."
  },
  {
    "id": "schuifpuzzel-5x5",
    "naam": "Schuifpuzzel 5x5",
    "icoon": "🧩",
    "uitleg": "Schuif de vakjes in de goede volgorde in een rooster van 5 bij 5."
  },
  {
    "id": "schuifpuzzel-6x6",
    "naam": "Schuifpuzzel 6×6",
    "icoon": "🧩",
    "uitleg": "Zes bij zes: flink schuiven."
  },
  {
    "id": "schuifpuzzel-groot",
    "naam": "Schuifpuzzel groot",
    "icoon": "🎲",
    "uitleg": "Vijf bij vijf in plaats van vier."
  },
  {
    "id": "schuifpuzzel-6x6-2",
    "naam": "Schuifpuzzel 6x6",
    "icoon": "🧩",
    "uitleg": "Schuif de vakjes in de goede volgorde in een rooster van 6 bij 6."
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
