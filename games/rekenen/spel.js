// Rekenen -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "rekenen-basis",
    "naam": "Rekenen",
    "icoon": "🧮",
    "uitleg": "Sommen die steeds moeilijker worden. Zestig seconden; goed antwoord is punten, fout kost er een."
  },
  {
    "id": "binair-rekenen",
    "naam": "Binair rekenen",
    "icoon": "💻",
    "uitleg": "Alleen nullen en enen."
  },
  {
    "id": "boodschappen-lijstje-rekenen",
    "naam": "Boodschappen lijstje rekenen",
    "icoon": "🛒",
    "uitleg": "Wat kost dit mandje bij elkaar?"
  },
  {
    "id": "hexadecimaal-rekenen",
    "naam": "Hexadecimaal rekenen",
    "icoon": "💻",
    "uitleg": "Tot F."
  },
  {
    "id": "kalender-rekenen",
    "naam": "Kalender-rekenen",
    "icoon": "📅",
    "uitleg": "Hoeveel dagen tot die datum?"
  },
  {
    "id": "kortingen-uitrekenen",
    "naam": "Kortingen uitrekenen",
    "icoon": "🏷",
    "uitleg": "Wat kost het na de korting?"
  },
  {
    "id": "omrekenen-gewicht",
    "naam": "Omrekenen gewicht",
    "icoon": "⚖",
    "uitleg": "Van gram tot ton."
  },
  {
    "id": "omrekenen-inhoud",
    "naam": "Omrekenen inhoud",
    "icoon": "🥤",
    "uitleg": "Van milliliter tot liter."
  },
  {
    "id": "omrekenen-lengte",
    "naam": "Omrekenen lengte",
    "icoon": "📏",
    "uitleg": "Van millimeter tot kilometer."
  },
  {
    "id": "omrekenen-oppervlakte",
    "naam": "Omrekenen oppervlakte",
    "icoon": "📐",
    "uitleg": "Van vierkante centimeter tot hectare."
  },
  {
    "id": "omrekenen-snelheid",
    "naam": "Omrekenen snelheid",
    "icoon": "🚗",
    "uitleg": "Kilometer per uur."
  },
  {
    "id": "omrekenen-tijd",
    "naam": "Omrekenen tijd",
    "icoon": "⏱",
    "uitleg": "Seconden, minuten, uren."
  },
  {
    "id": "rekenen-met-lucifers",
    "naam": "Rekenen met lucifers",
    "icoon": "🔥",
    "uitleg": "Maak de som kloppend."
  },
  {
    "id": "rekenen-met-pijlen",
    "naam": "Rekenen met pijlen",
    "icoon": "🧭",
    "uitleg": "Volg de pijlen en kom bij het goede getal."
  },
  {
    "id": "rekenen-met-recepten",
    "naam": "Rekenen met recepten",
    "icoon": "🍳",
    "uitleg": "Voor zes personen in plaats van twee."
  },
  {
    "id": "rekenen-met-wisselgeld",
    "naam": "Rekenen met wisselgeld",
    "icoon": "💰",
    "uitleg": "Wat krijg je terug?"
  },
  {
    "id": "rekenen-onder-tijdsdruk",
    "naam": "Rekenen onder tijdsdruk",
    "icoon": "⏳",
    "uitleg": "Reken de sommen uit voordat de tijd om is."
  },
  {
    "id": "rekenen-afronden-op-tientallen",
    "naam": "Rekenen: afronden op tientallen",
    "icoon": "🔟",
    "uitleg": "Rekenspel met afronden op tientallen: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-breuken-optellen-met-dezelfde-noemer",
    "naam": "Rekenen: breuken optellen met dezelfde noemer",
    "icoon": "🍕",
    "uitleg": "Rekenspel met breuken optellen met dezelfde noemer: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-breuken-van-pizza-s",
    "naam": "Rekenen: breuken van pizza's",
    "icoon": "🍕",
    "uitleg": "Rekenspel met breuken van pizza's: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-breuken-vereenvoudigen",
    "naam": "Rekenen: breuken vereenvoudigen",
    "icoon": "🍕",
    "uitleg": "Rekenspel met breuken vereenvoudigen: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-breuken-vergelijken",
    "naam": "Rekenen: breuken vergelijken",
    "icoon": "🍕",
    "uitleg": "Rekenspel met breuken vergelijken: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-cijferen-met-drie-getallen",
    "naam": "Rekenen: cijferen met drie getallen",
    "icoon": "🔢",
    "uitleg": "Rekenspel met cijferen met drie getallen: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-deeltafels-door-elkaar",
    "naam": "Rekenen: deeltafels door elkaar",
    "icoon": "➗",
    "uitleg": "Rekenspel met deeltafels door elkaar: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-delen-met-rest",
    "naam": "Rekenen: delen met rest",
    "icoon": "🔢",
    "uitleg": "Rekenspel met delen met rest: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-delen-zonder-rest",
    "naam": "Rekenen: delen zonder rest",
    "icoon": "🔢",
    "uitleg": "Rekenspel met delen zonder rest: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-geld-rekenen-tot-10-euro",
    "naam": "Rekenen: geld rekenen tot 10 euro",
    "icoon": "💶",
    "uitleg": "Rekenspel met geld rekenen tot 10 euro: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-geld-rekenen-tot-100-euro",
    "naam": "Rekenen: geld rekenen tot 100 euro",
    "icoon": "💸",
    "uitleg": "Rekenspel met geld rekenen tot 100 euro: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-gemiddelde-uitrekenen",
    "naam": "Rekenen: gemiddelde uitrekenen",
    "icoon": "➗",
    "uitleg": "Rekenspel met gemiddelde uitrekenen: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-getallen-tot-10-000",
    "naam": "Rekenen: getallen tot 10.000",
    "icoon": "🧮",
    "uitleg": "Rekenspel met getallen tot 10.000: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-getallen-tot-100-000",
    "naam": "Rekenen: getallen tot 100.000",
    "icoon": "🔢",
    "uitleg": "Rekenspel met getallen tot 100.000: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-getallenlijn",
    "naam": "Rekenen: getallenlijn",
    "icoon": "📐",
    "uitleg": "Rekenspel met getallenlijn: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-gewichten-gram-en-kilogram",
    "naam": "Rekenen: gewichten: gram en kilogram",
    "icoon": "⚖️",
    "uitleg": "Rekenspel met gewichten: gram en kilogram: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-grote-vermenigvuldigingen",
    "naam": "Rekenen: grote vermenigvuldigingen",
    "icoon": "🔢",
    "uitleg": "Rekenspel met grote vermenigvuldigingen: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-inhoud-van-een-balk",
    "naam": "Rekenen: inhoud van een balk",
    "icoon": "🔢",
    "uitleg": "Rekenspel met inhoud van een balk: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-inhoud-liters-en-milliliters",
    "naam": "Rekenen: inhoud: liters en milliliters",
    "icoon": "🧴",
    "uitleg": "Rekenspel met inhoud: liters en milliliters: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-keersommen-en-deelsommen-mix",
    "naam": "Rekenen: keersommen en deelsommen mix",
    "icoon": "✖",
    "uitleg": "Rekenspel met keersommen en deelsommen mix: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-klok-lezen-halve-uren",
    "naam": "Rekenen: klok lezen halve uren",
    "icoon": "🧮",
    "uitleg": "Rekenspel met klok lezen halve uren: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-klok-lezen-hele-uren",
    "naam": "Rekenen: klok lezen hele uren",
    "icoon": "🧮",
    "uitleg": "Rekenspel met klok lezen hele uren: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-klok-lezen-op-vijf-minuten",
    "naam": "Rekenen: klok lezen op vijf minuten",
    "icoon": "🧮",
    "uitleg": "Rekenspel met klok lezen op vijf minuten: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-kommagetallen-aftrekken",
    "naam": "Rekenen: kommagetallen aftrekken",
    "icoon": "➖",
    "uitleg": "Rekenspel met kommagetallen aftrekken: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-kommagetallen-optellen",
    "naam": "Rekenen: kommagetallen optellen",
    "icoon": "➕",
    "uitleg": "Rekenspel met kommagetallen optellen: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-kwadraatgetallen",
    "naam": "Rekenen: kwadraatgetallen",
    "icoon": "🔲",
    "uitleg": "Rekenspel met kwadraatgetallen: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-machtsverheffen",
    "naam": "Rekenen: machtsverheffen",
    "icoon": "🔢",
    "uitleg": "Rekenspel met machtsverheffen: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-maten-kilometers",
    "naam": "Rekenen: maten: kilometers",
    "icoon": "🛣️",
    "uitleg": "Rekenspel met maten: kilometers: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-maten-meters-en-centimeters",
    "naam": "Rekenen: maten: meters en centimeters",
    "icoon": "📏",
    "uitleg": "Rekenspel met maten: meters en centimeters: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-negatieve-getallen",
    "naam": "Rekenen: negatieve getallen",
    "icoon": "➖",
    "uitleg": "Rekenspel met negatieve getallen: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-omtrek-en-oppervlakte",
    "naam": "Rekenen: omtrek en oppervlakte",
    "icoon": "🔢",
    "uitleg": "Rekenspel met omtrek en oppervlakte: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-procenten-erbij-en-eraf",
    "naam": "Rekenen: procenten erbij en eraf",
    "icoon": "➕",
    "uitleg": "Rekenspel met procenten erbij en eraf: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-procenten-van-een-getal",
    "naam": "Rekenen: procenten van een getal",
    "icoon": "💯",
    "uitleg": "Rekenspel met procenten van een getal: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-schaal-rekenen",
    "naam": "Rekenen: schaal rekenen",
    "icoon": "🔢",
    "uitleg": "Rekenspel met schaal rekenen: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-schatten-hoe-groot-iets-is",
    "naam": "Rekenen: schatten hoe groot iets is",
    "icoon": "📏",
    "uitleg": "Rekenspel met schatten hoe groot iets is: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-teruggeven-van-wisselgeld",
    "naam": "Rekenen: teruggeven van wisselgeld",
    "icoon": "🧮",
    "uitleg": "Rekenspel met teruggeven van wisselgeld: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-tijd-rekenen-met-uren-en-minuten",
    "naam": "Rekenen: tijd rekenen met uren en minuten",
    "icoon": "🧮",
    "uitleg": "Rekenspel met tijd rekenen met uren en minuten: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-verhoudingen",
    "naam": "Rekenen: verhoudingen",
    "icoon": "🔢",
    "uitleg": "Rekenspel met verhoudingen: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-wortels-trekken",
    "naam": "Rekenen: wortels trekken",
    "icoon": "🔢",
    "uitleg": "Rekenspel met wortels trekken: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "schaalrekenen",
    "naam": "Schaalrekenen",
    "icoon": "🗺",
    "uitleg": "Van kaart naar werkelijkheid."
  },
  {
    "id": "temperatuur-rekenen",
    "naam": "Temperatuur rekenen",
    "icoon": "🌡️",
    "uitleg": "Verschillen tussen temperaturen uitrekenen."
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
