// Getallen -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "breuken-naar-kommagetallen",
    "naam": "Breuken naar kommagetallen",
    "icoon": "½",
    "uitleg": "Van een kwart naar 0,25."
  },
  {
    "id": "geheugen-getallenreeks",
    "naam": "Geheugen: getallenreeks",
    "icoon": "🔢",
    "uitleg": "Zeg de getallen na."
  },
  {
    "id": "gemiddelde-van-twee-getallen",
    "naam": "Gemiddelde van twee getallen",
    "icoon": "📊",
    "uitleg": "Het midden vinden."
  },
  {
    "id": "getallen-ontbinden",
    "naam": "Getallen ontbinden",
    "icoon": "🌳",
    "uitleg": "Schrijf als product van priemgetallen."
  },
  {
    "id": "getallen-op-volgorde-zetten",
    "naam": "Getallen op volgorde zetten",
    "icoon": "🔢",
    "uitleg": "Klein naar groot, snel."
  },
  {
    "id": "getallenmolen",
    "naam": "Getallenmolen",
    "icoon": "🎰",
    "uitleg": "Zoek het getal dat aan alle eisen voldoet."
  },
  {
    "id": "getallenpiramide",
    "naam": "Getallenpiramide",
    "icoon": "🔺",
    "uitleg": "Vul de piramide met de juiste sommen."
  },
  {
    "id": "getallenraadsel",
    "naam": "Getallenraadsel",
    "icoon": "➗",
    "uitleg": "Los de rekenslang stap voor stap op."
  },
  {
    "id": "getallenrad",
    "naam": "Getallenrad",
    "icoon": "🎲",
    "uitleg": "Draai de ringen tot de sommen kloppen."
  },
  {
    "id": "getallenreeksen",
    "naam": "Getallenreeksen",
    "icoon": "📈",
    "uitleg": "Wat komt er hierna?"
  },
  {
    "id": "getallenvriendjes-zoeken",
    "naam": "Getallenvriendjes zoeken",
    "icoon": "🤝",
    "uitleg": "Klik twee getallen aan die samen tien zijn."
  },
  {
    "id": "kommagetallen",
    "naam": "Kommagetallen",
    "icoon": "🔸",
    "uitleg": "Optellen en vermenigvuldigen met komma's."
  },
  {
    "id": "negatieve-getallen",
    "naam": "Negatieve getallen",
    "icoon": "🧊",
    "uitleg": "Rekenen onder nul."
  },
  {
    "id": "onthoud-de-getallenrij",
    "naam": "Onthoud de getallenrij",
    "icoon": "🔢",
    "uitleg": "Kijk goed naar de getallen en tik ze in dezelfde volgorde na."
  },
  {
    "id": "patronen-getallen-met-sprongen",
    "naam": "Patronen: getallen met sprongen",
    "icoon": "🔢",
    "uitleg": "Ontdek de regel."
  },
  {
    "id": "priemgetallen-tot-100",
    "naam": "Priemgetallen tot 100",
    "icoon": "🔢",
    "uitleg": "Welke zijn het?"
  },
  {
    "id": "priemgetallen-zoeken",
    "naam": "Priemgetallen zoeken",
    "icoon": "🔍",
    "uitleg": "Klik alle priemgetallen aan."
  },
  {
    "id": "vermenigvuldigen-met-grote-getallen",
    "naam": "Vermenigvuldigen met grote getallen",
    "icoon": "✖",
    "uitleg": "Tweecijferig keer tweecijferig."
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
