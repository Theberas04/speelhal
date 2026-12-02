// Water -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "onderwater-bubbels",
    "naam": "Onderwater-bubbels",
    "icoon": "🎮",
    "uitleg": "Duik en haal lucht."
  },
  {
    "id": "puzzel-de-kan-met-water",
    "naam": "Puzzel: de kan met water",
    "icoon": "🫗",
    "uitleg": "Meet precies vier liter af."
  },
  {
    "id": "water-en-emmer",
    "naam": "Water en emmer",
    "icoon": "💧",
    "uitleg": "Meet precies vier liter af."
  },
  {
    "id": "water-overgieten",
    "naam": "Water overgieten",
    "icoon": "🚰",
    "uitleg": "Giet het water zonder te morsen."
  },
  {
    "id": "water-schenken",
    "naam": "Water schenken",
    "icoon": "💧",
    "uitleg": "Krijg precies de juiste hoeveelheid."
  },
  {
    "id": "water-sorteren",
    "naam": "Water sorteren",
    "icoon": "🧪",
    "uitleg": "Giet water over tot elke buis één kleur heeft."
  },
  {
    "id": "water-spuiten",
    "naam": "Water spuiten",
    "icoon": "💦",
    "uitleg": "Blus de brandjes voordat ze uitbreiden."
  },
  {
    "id": "waterglijbaan",
    "naam": "Waterglijbaan",
    "icoon": "💦",
    "uitleg": "Blijf in de baan."
  },
  {
    "id": "waterglijden",
    "naam": "Waterglijden",
    "icoon": "🌊",
    "uitleg": "Glijd over het water en ontwijk de obstakels."
  },
  {
    "id": "waterleiding-leggen",
    "naam": "Waterleiding leggen",
    "icoon": "🚰",
    "uitleg": "Leg de buizen zodat het water stroomt."
  },
  {
    "id": "watermeloen-splitsen",
    "naam": "Watermeloen splitsen",
    "icoon": "🍉",
    "uitleg": "Splits de watermeloenen met de muis."
  },
  {
    "id": "waterpassen",
    "naam": "Waterpassen",
    "icoon": "🫗",
    "uitleg": "Meet de waterstand en giet tot precies vol."
  },
  {
    "id": "waterverdelen",
    "naam": "Waterverdelen",
    "icoon": "🎲",
    "uitleg": "Verdeel het water in gelijke delen."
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
