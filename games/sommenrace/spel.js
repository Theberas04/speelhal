// Sommenrace -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "sommenrace-met-alle-bewerkingen",
    "naam": "Sommenrace met alle bewerkingen",
    "icoon": "⏱️",
    "uitleg": "Race tegen de klok met sommen over alle bewerkingen."
  },
  {
    "id": "sommenrace-met-breuken",
    "naam": "Sommenrace met breuken",
    "icoon": "➗",
    "uitleg": "Race tegen de klok met sommen over breuken."
  },
  {
    "id": "sommenrace-met-cijferen",
    "naam": "Sommenrace met cijferen",
    "icoon": "🏁",
    "uitleg": "Race tegen de klok met sommen over cijferen."
  },
  {
    "id": "sommenrace-met-geld",
    "naam": "Sommenrace met geld",
    "icoon": "⏱️",
    "uitleg": "Race tegen de klok met sommen over geld."
  },
  {
    "id": "sommenrace-met-gemiddelden",
    "naam": "Sommenrace met gemiddelden",
    "icoon": "🏁",
    "uitleg": "Race tegen de klok met sommen over gemiddelden."
  },
  {
    "id": "sommenrace-met-gewicht",
    "naam": "Sommenrace met gewicht",
    "icoon": "⏱",
    "uitleg": "Race tegen de klok met sommen over gewicht."
  },
  {
    "id": "sommenrace-met-grote-getallen",
    "naam": "Sommenrace met grote getallen",
    "icoon": "🏁",
    "uitleg": "Race tegen de klok met sommen over grote getallen."
  },
  {
    "id": "sommenrace-met-keer",
    "naam": "Sommenrace met keer",
    "icoon": "⏱️",
    "uitleg": "Race tegen de klok met sommen over keer."
  },
  {
    "id": "sommenrace-met-keer-en-deel",
    "naam": "Sommenrace met keer en deel",
    "icoon": "➗",
    "uitleg": "Race tegen de klok met sommen over keer en deel."
  },
  {
    "id": "sommenrace-met-kommagetallen",
    "naam": "Sommenrace met kommagetallen",
    "icoon": "⏱️",
    "uitleg": "Race tegen de klok met sommen over kommagetallen."
  },
  {
    "id": "sommenrace-met-lengte",
    "naam": "Sommenrace met lengte",
    "icoon": "🏁",
    "uitleg": "Race tegen de klok met sommen over lengte."
  },
  {
    "id": "sommenrace-met-liters",
    "naam": "Sommenrace met liters",
    "icoon": "⏱",
    "uitleg": "Race tegen de klok met sommen over liters."
  },
  {
    "id": "sommenrace-met-min",
    "naam": "Sommenrace met min",
    "icoon": "➖",
    "uitleg": "Race tegen de klok met sommen over min."
  },
  {
    "id": "sommenrace-met-negatieve-getallen",
    "naam": "Sommenrace met negatieve getallen",
    "icoon": "🏁",
    "uitleg": "Race tegen de klok met sommen over negatieve getallen."
  },
  {
    "id": "sommenrace-met-omtrek",
    "naam": "Sommenrace met omtrek",
    "icoon": "⏱",
    "uitleg": "Race tegen de klok met sommen over omtrek."
  },
  {
    "id": "sommenrace-met-oppervlakte",
    "naam": "Sommenrace met oppervlakte",
    "icoon": "⏱",
    "uitleg": "Race tegen de klok met sommen over oppervlakte."
  },
  {
    "id": "sommenrace-met-plus",
    "naam": "Sommenrace met plus",
    "icoon": "🏁",
    "uitleg": "Race tegen de klok met sommen over plus."
  },
  {
    "id": "sommenrace-met-plus-en-min",
    "naam": "Sommenrace met plus en min",
    "icoon": "➕",
    "uitleg": "Race tegen de klok met sommen over plus en min."
  },
  {
    "id": "sommenrace-met-procenten",
    "naam": "Sommenrace met procenten",
    "icoon": "％",
    "uitleg": "Race tegen de klok met sommen over procenten."
  },
  {
    "id": "sommenrace-met-schaal",
    "naam": "Sommenrace met schaal",
    "icoon": "🏁",
    "uitleg": "Race tegen de klok met sommen over schaal."
  },
  {
    "id": "sommenrace-met-schatten",
    "naam": "Sommenrace met schatten",
    "icoon": "🏁",
    "uitleg": "Race tegen de klok met sommen over schatten."
  },
  {
    "id": "sommenrace-met-tijd",
    "naam": "Sommenrace met tijd",
    "icoon": "🏁",
    "uitleg": "Race tegen de klok met sommen over tijd."
  },
  {
    "id": "sommenrace-met-verhoudingen",
    "naam": "Sommenrace met verhoudingen",
    "icoon": "🏁",
    "uitleg": "Race tegen de klok met sommen over verhoudingen."
  },
  {
    "id": "sommenrace-afronden-op-tientallen",
    "naam": "Sommenrace: afronden op tientallen",
    "icoon": "🏁",
    "uitleg": "Race tegen de klok met sommen over afronden op tientallen."
  },
  {
    "id": "sommenrace-breuken-optellen-met-dezelfde-noemer",
    "naam": "Sommenrace: breuken optellen met dezelfde noemer",
    "icoon": "🏁",
    "uitleg": "Race tegen de klok met sommen over breuken optellen met dezelfde noemer."
  },
  {
    "id": "sommenrace-breuken-van-pizza-s",
    "naam": "Sommenrace: breuken van pizza's",
    "icoon": "🏁",
    "uitleg": "Race tegen de klok met sommen over breuken van pizza's."
  },
  {
    "id": "sommenrace-breuken-vereenvoudigen",
    "naam": "Sommenrace: breuken vereenvoudigen",
    "icoon": "🏁",
    "uitleg": "Race tegen de klok met sommen over breuken vereenvoudigen."
  },
  {
    "id": "sommenrace-breuken-vergelijken",
    "naam": "Sommenrace: breuken vergelijken",
    "icoon": "🏁",
    "uitleg": "Race tegen de klok met sommen over breuken vergelijken."
  },
  {
    "id": "sommenrace-cijferen-met-drie-getallen",
    "naam": "Sommenrace: cijferen met drie getallen",
    "icoon": "🏁",
    "uitleg": "Race tegen de klok met sommen over cijferen met drie getallen."
  },
  {
    "id": "sommenrace-deeltafels-door-elkaar",
    "naam": "Sommenrace: deeltafels door elkaar",
    "icoon": "➗",
    "uitleg": "Race tegen de klok met sommen over deeltafels door elkaar."
  },
  {
    "id": "sommenrace-delen-met-rest",
    "naam": "Sommenrace: delen met rest",
    "icoon": "🔢",
    "uitleg": "Race tegen de klok met sommen over delen met rest."
  },
  {
    "id": "sommenrace-delen-zonder-rest",
    "naam": "Sommenrace: delen zonder rest",
    "icoon": "🔢",
    "uitleg": "Race tegen de klok met sommen over delen zonder rest."
  },
  {
    "id": "sommenrace-geld-rekenen-tot-10-euro",
    "naam": "Sommenrace: geld rekenen tot 10 euro",
    "icoon": "💵",
    "uitleg": "Race tegen de klok met sommen over geld rekenen tot 10 euro."
  },
  {
    "id": "sommenrace-geld-rekenen-tot-100-euro",
    "naam": "Sommenrace: geld rekenen tot 100 euro",
    "icoon": "🏦",
    "uitleg": "Race tegen de klok met sommen over geld rekenen tot 100 euro."
  },
  {
    "id": "sommenrace-gemiddelde-uitrekenen",
    "naam": "Sommenrace: gemiddelde uitrekenen",
    "icoon": "🏁",
    "uitleg": "Race tegen de klok met sommen over gemiddelde uitrekenen."
  },
  {
    "id": "sommenrace-getallen-tot-10-000",
    "naam": "Sommenrace: getallen tot 10.000",
    "icoon": "🧮",
    "uitleg": "Race tegen de klok met sommen over getallen tot 10.000."
  },
  {
    "id": "sommenrace-getallen-tot-100-000",
    "naam": "Sommenrace: getallen tot 100.000",
    "icoon": "🏁",
    "uitleg": "Race tegen de klok met sommen over getallen tot 100.000."
  },
  {
    "id": "sommenrace-getallenlijn",
    "naam": "Sommenrace: getallenlijn",
    "icoon": "🏁",
    "uitleg": "Race tegen de klok met sommen over getallenlijn."
  },
  {
    "id": "sommenrace-gewichten-gram-en-kilogram",
    "naam": "Sommenrace: gewichten: gram en kilogram",
    "icoon": "⚖️",
    "uitleg": "Race tegen de klok met sommen over gewichten: gram en kilogram."
  },
  {
    "id": "sommenrace-grote-vermenigvuldigingen",
    "naam": "Sommenrace: grote vermenigvuldigingen",
    "icoon": "🔢",
    "uitleg": "Race tegen de klok met sommen over grote vermenigvuldigingen."
  },
  {
    "id": "sommenrace-inhoud-van-een-balk",
    "naam": "Sommenrace: inhoud van een balk",
    "icoon": "🏁",
    "uitleg": "Race tegen de klok met sommen over inhoud van een balk."
  },
  {
    "id": "sommenrace-inhoud-liters-en-milliliters",
    "naam": "Sommenrace: inhoud: liters en milliliters",
    "icoon": "🧴",
    "uitleg": "Race tegen de klok met sommen over inhoud: liters en milliliters."
  },
  {
    "id": "sommenrace-keersommen-en-deelsommen-mix",
    "naam": "Sommenrace: keersommen en deelsommen mix",
    "icoon": "✖",
    "uitleg": "Race tegen de klok met sommen over keersommen en deelsommen mix."
  },
  {
    "id": "sommenrace-klok-lezen-halve-uren",
    "naam": "Sommenrace: klok lezen halve uren",
    "icoon": "⏱️",
    "uitleg": "Race tegen de klok met sommen over klok lezen halve uren."
  },
  {
    "id": "sommenrace-klok-lezen-hele-uren",
    "naam": "Sommenrace: klok lezen hele uren",
    "icoon": "⏱️",
    "uitleg": "Race tegen de klok met sommen over klok lezen hele uren."
  },
  {
    "id": "sommenrace-klok-lezen-op-vijf-minuten",
    "naam": "Sommenrace: klok lezen op vijf minuten",
    "icoon": "⏱️",
    "uitleg": "Race tegen de klok met sommen over klok lezen op vijf minuten."
  },
  {
    "id": "sommenrace-kommagetallen-aftrekken",
    "naam": "Sommenrace: kommagetallen aftrekken",
    "icoon": "🏁",
    "uitleg": "Race tegen de klok met sommen over kommagetallen aftrekken."
  },
  {
    "id": "sommenrace-kommagetallen-optellen",
    "naam": "Sommenrace: kommagetallen optellen",
    "icoon": "🏁",
    "uitleg": "Race tegen de klok met sommen over kommagetallen optellen."
  },
  {
    "id": "sommenrace-kwadraatgetallen",
    "naam": "Sommenrace: kwadraatgetallen",
    "icoon": "🏁",
    "uitleg": "Race tegen de klok met sommen over kwadraatgetallen."
  },
  {
    "id": "sommenrace-machtsverheffen",
    "naam": "Sommenrace: machtsverheffen",
    "icoon": "🏁",
    "uitleg": "Race tegen de klok met sommen over machtsverheffen."
  },
  {
    "id": "sommenrace-maten-kilometers",
    "naam": "Sommenrace: maten: kilometers",
    "icoon": "🛣️",
    "uitleg": "Race tegen de klok met sommen over maten: kilometers."
  },
  {
    "id": "sommenrace-maten-meters-en-centimeters",
    "naam": "Sommenrace: maten: meters en centimeters",
    "icoon": "📐",
    "uitleg": "Race tegen de klok met sommen over maten: meters en centimeters."
  },
  {
    "id": "sommenrace-negatieve-getallen",
    "naam": "Sommenrace: negatieve getallen",
    "icoon": "🏁",
    "uitleg": "Race tegen de klok met sommen over negatieve getallen."
  },
  {
    "id": "sommenrace-omtrek-en-oppervlakte",
    "naam": "Sommenrace: omtrek en oppervlakte",
    "icoon": "🏁",
    "uitleg": "Race tegen de klok met sommen over omtrek en oppervlakte."
  },
  {
    "id": "sommenrace-procenten-erbij-en-eraf",
    "naam": "Sommenrace: procenten erbij en eraf",
    "icoon": "🏁",
    "uitleg": "Race tegen de klok met sommen over procenten erbij en eraf."
  },
  {
    "id": "sommenrace-procenten-van-een-getal",
    "naam": "Sommenrace: procenten van een getal",
    "icoon": "⏱️",
    "uitleg": "Race tegen de klok met sommen over procenten van een getal."
  },
  {
    "id": "sommenrace-schaal-rekenen",
    "naam": "Sommenrace: schaal rekenen",
    "icoon": "🏁",
    "uitleg": "Race tegen de klok met sommen over schaal rekenen."
  },
  {
    "id": "sommenrace-schatten-hoe-groot-iets-is",
    "naam": "Sommenrace: schatten hoe groot iets is",
    "icoon": "🏁",
    "uitleg": "Race tegen de klok met sommen over schatten hoe groot iets is."
  },
  {
    "id": "sommenrace-teruggeven-van-wisselgeld",
    "naam": "Sommenrace: teruggeven van wisselgeld",
    "icoon": "⏱️",
    "uitleg": "Race tegen de klok met sommen over teruggeven van wisselgeld."
  },
  {
    "id": "sommenrace-tijd-rekenen-met-uren-en-minuten",
    "naam": "Sommenrace: tijd rekenen met uren en minuten",
    "icoon": "⏰",
    "uitleg": "Race tegen de klok met sommen over tijd rekenen met uren en minuten."
  },
  {
    "id": "sommenrace-verhoudingen",
    "naam": "Sommenrace: verhoudingen",
    "icoon": "🏁",
    "uitleg": "Race tegen de klok met sommen over verhoudingen."
  },
  {
    "id": "sommenrace-wortels-trekken",
    "naam": "Sommenrace: wortels trekken",
    "icoon": "🏁",
    "uitleg": "Race tegen de klok met sommen over wortels trekken."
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
