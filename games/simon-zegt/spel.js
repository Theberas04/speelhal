// Simon zegt -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "simon-zegt-beroeper",
    "naam": "Simon zegt: beroeper",
    "icoon": "🧠",
    "uitleg": "Onthoud de reeks van beroeper en herhaal hem steeds langer."
  },
  {
    "id": "simon-zegt-bloemen",
    "naam": "Simon zegt: bloemen",
    "icoon": "🌷",
    "uitleg": "Onthoud de reeks van bloemen en herhaal hem steeds langer."
  },
  {
    "id": "simon-zegt-emoticons",
    "naam": "Simon zegt: emoticons",
    "icoon": "🧠",
    "uitleg": "Onthoud de reeks van emoticons en herhaal hem steeds langer."
  },
  {
    "id": "simon-zegt-fruit",
    "naam": "Simon zegt: fruit",
    "icoon": "🍌",
    "uitleg": "Onthoud de reeks van fruit en herhaal hem steeds langer."
  },
  {
    "id": "simon-zegt-gereedschap",
    "naam": "Simon zegt: gereedschap",
    "icoon": "🧠",
    "uitleg": "Onthoud de reeks van gereedschap en herhaal hem steeds langer."
  },
  {
    "id": "simon-zegt-kinderen",
    "naam": "Simon zegt: kinderen",
    "icoon": "🎈",
    "uitleg": "Onthoud de reeks van kinderen en herhaal hem steeds langer."
  },
  {
    "id": "simon-zegt-snoep",
    "naam": "Simon zegt: snoep",
    "icoon": "🍬",
    "uitleg": "Onthoud de reeks van snoep en herhaal hem steeds langer."
  },
  {
    "id": "simon-zegt-vlaggen",
    "naam": "Simon zegt: vlaggen",
    "icoon": "🏳️",
    "uitleg": "Onthoud de reeks van vlaggen en herhaal hem steeds langer."
  },
  {
    "id": "simon-zegt-voertuigen",
    "naam": "Simon zegt: voertuigen",
    "icoon": "🧠",
    "uitleg": "Onthoud de reeks van voertuigen en herhaal hem steeds langer."
  },
  {
    "id": "simon-zegt-vruchten-van-de-zomer",
    "naam": "Simon zegt: vruchten van de zomer",
    "icoon": "🍓",
    "uitleg": "Onthoud de reeks van vruchten van de zomer en herhaal hem steeds langer."
  },
  {
    "id": "simon-zegt-weer",
    "naam": "Simon zegt: weer",
    "icoon": "🌦️",
    "uitleg": "Onthoud de reeks van weer en herhaal hem steeds langer."
  },
  {
    "id": "simon-zegt-boerderij",
    "naam": "Simon zegt: boerderij",
    "icoon": "🐮",
    "uitleg": "Onthoud de reeks van boerderij en herhaal hem steeds langer."
  },
  {
    "id": "simon-zegt-cijfers",
    "naam": "Simon zegt: cijfers",
    "icoon": "🔢",
    "uitleg": "Onthoud de reeks van cijfers en herhaal hem steeds langer."
  },
  {
    "id": "simon-zegt-dieren",
    "naam": "Simon zegt: dieren",
    "icoon": "🐾",
    "uitleg": "Onthoud de reeks van dieren en herhaal hem steeds langer."
  },
  {
    "id": "simon-zegt-kleding",
    "naam": "Simon zegt: kleding",
    "icoon": "🧠",
    "uitleg": "Onthoud de reeks van kleding en herhaal hem steeds langer."
  },
  {
    "id": "simon-zegt-letters",
    "naam": "Simon zegt: letters",
    "icoon": "🔤",
    "uitleg": "Onthoud de reeks van letters en herhaal hem steeds langer."
  },
  {
    "id": "simon-zegt-muziekinstrumenten",
    "naam": "Simon zegt: muziekinstrumenten",
    "icoon": "🥁",
    "uitleg": "Onthoud de reeks van muziekinstrumenten en herhaal hem steeds langer."
  },
  {
    "id": "simon-zegt-vormen",
    "naam": "Simon zegt: vormen",
    "icoon": "🔷",
    "uitleg": "Onthoud de reeks van vormen en herhaal hem steeds langer."
  },
  {
    "id": "simon-zegt-winter",
    "naam": "Simon zegt: winter",
    "icoon": "❄️",
    "uitleg": "Onthoud de reeks van winter en herhaal hem steeds langer."
  },
  {
    "id": "simon-zegt-zeedieren",
    "naam": "Simon zegt: zeedieren",
    "icoon": "🐬",
    "uitleg": "Onthoud de reeks van zeedieren en herhaal hem steeds langer."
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
