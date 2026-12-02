// Logica -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "cluedo-logica",
    "naam": "Cluedo-logica",
    "icoon": "🔍",
    "uitleg": "Verdachten, wapens en kamers; drie kaarten in de envelop. Sluit logisch uit door vragen te stellen."
  },
  {
    "id": "logica-de-stoelen-in-de-klas",
    "naam": "Logica: de stoelen in de klas",
    "icoon": "🪑",
    "uitleg": "Wie zit waar?"
  },
  {
    "id": "logica-de-taart-voor-de-verjaardag",
    "naam": "Logica: de taart voor de verjaardag",
    "icoon": "🎂",
    "uitleg": "Wie heeft de taart gemaakt?"
  },
  {
    "id": "logica-de-trein-gemist",
    "naam": "Logica: de trein gemist",
    "icoon": "🚆",
    "uitleg": "Wie kwam te laat en waarom?"
  },
  {
    "id": "logica-de-verdwenen-sleutel",
    "naam": "Logica: de verdwenen sleutel",
    "icoon": "🔑",
    "uitleg": "Zoek uit wie de sleutel heeft."
  },
  {
    "id": "logica-wegen-en-bruggen",
    "naam": "Logica: wegen en bruggen",
    "icoon": "🛣️",
    "uitleg": "Bedenk via de wegen welke huizen je vanaf A kunt bereiken."
  },
  {
    "id": "logica-wie-is-de-dader",
    "naam": "Logica: wie is de dader?",
    "icoon": "🕵",
    "uitleg": "Lees de aanwijzingen en wijs de dader aan."
  },
  {
    "id": "logica-wie-woont-waar",
    "naam": "Logica: wie woont waar?",
    "icoon": "🏠",
    "uitleg": "Los met de aanwijzingen op wie welk huis en welk huisdier heeft."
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
