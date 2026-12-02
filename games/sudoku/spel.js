// Sudoku -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "arrow-sudoku",
    "naam": "Arrow sudoku",
    "icoon": "🎯",
    "uitleg": "Pijlen met een som."
  },
  {
    "id": "arrow-sudoku-9x9",
    "naam": "Arrow sudoku 9x9",
    "icoon": "🧩",
    "uitleg": "Sudoku-variant: de pijlsom wijst naar het vakje met de uitkomst."
  },
  {
    "id": "hyper-sudoku",
    "naam": "Hyper sudoku",
    "icoon": "🟪",
    "uitleg": "Extra gekleurde vakken met eigen getallen."
  },
  {
    "id": "renban-sudoku",
    "naam": "Renban sudoku",
    "icoon": "📏",
    "uitleg": "Opeenvolgende reeksen in één vakje."
  },
  {
    "id": "samurai-sudoku",
    "naam": "Samurai sudoku",
    "icoon": "⚔️",
    "uitleg": "Vijf sudoku's die elkaar overlappen."
  },
  {
    "id": "sudoku-x",
    "naam": "Sudoku X",
    "icoon": "❌",
    "uitleg": "Beide diagonalen én de blokken."
  },
  {
    "id": "sudoku-x-voor-gevorderden",
    "naam": "Sudoku X voor gevorderden",
    "icoon": "🧩",
    "uitleg": "Sudoku-variant: beide diagonalen tellen mee."
  },
  {
    "id": "sudoku-estafette-2",
    "naam": "Sudoku estafette",
    "icoon": "🧩",
    "uitleg": "Sudoku-variant: na elk goed cijfer gaat de beurt naar de ander."
  },
  {
    "id": "sudoku-in-het-donker",
    "naam": "Sudoku in het donker",
    "icoon": "🌙",
    "uitleg": "Zwarte achtergrond, rustig voor de ogen."
  },
  {
    "id": "sudoku-met-groter-dan-tekens",
    "naam": "Sudoku met 'groter dan'-tekens",
    "icoon": "🧩",
    "uitleg": "Sudoku-variant: de tekens zeggen welk vakje groter is."
  },
  {
    "id": "sudoku-met-alleen-letters",
    "naam": "Sudoku met alleen letters",
    "icoon": "🧩",
    "uitleg": "Sudoku-variant: de cijfers zijn letters geworden."
  },
  {
    "id": "sudoku-met-dubbele-blokken",
    "naam": "Sudoku met dubbele blokken",
    "icoon": "🧩",
    "uitleg": "Sudoku-variant: blokken van een ongebruikelijke vorm."
  },
  {
    "id": "sudoku-met-een-eigen-regeltje",
    "naam": "Sudoku met een eigen regeltje",
    "icoon": "🧩",
    "uitleg": "Sudoku-variant: de variant waarin je zelf een extra regel kiest."
  },
  {
    "id": "sudoku-met-even-vakjes",
    "naam": "Sudoku met even vakjes",
    "icoon": "🧩",
    "uitleg": "Sudoku-variant: grijs gekleurde vakjes bevatten een even cijfer."
  },
  {
    "id": "sudoku-met-even-vakken",
    "naam": "Sudoku met even vakken",
    "icoon": "🟢",
    "uitleg": "Alleen even cijfers in de grijze vakken."
  },
  {
    "id": "sudoku-met-extra-diagonaal",
    "naam": "Sudoku met extra diagonaal",
    "icoon": "🧩",
    "uitleg": "Sudoku-variant: naast rijen en kolommen telt ook een diagonaal mee."
  },
  {
    "id": "sudoku-met-groot-en-klein",
    "naam": "Sudoku met groot en klein",
    "icoon": "🧩",
    "uitleg": "Sudoku-variant: in elk blok staan de cijfers in oplopende volgorde."
  },
  {
    "id": "sudoku-met-muren",
    "naam": "Sudoku met muren",
    "icoon": "🧱",
    "uitleg": "Sudoku-variant: een muur betekent: geen gelijke cijfers aan weerszijden."
  },
  {
    "id": "sudoku-met-oneven-vakjes",
    "naam": "Sudoku met oneven vakjes",
    "icoon": "⬛",
    "uitleg": "Sudoku-variant: grijs gekleurde vakjes bevatten een oneven cijfer."
  },
  {
    "id": "sudoku-met-oneven-vakken",
    "naam": "Sudoku met oneven vakken",
    "icoon": "🔵",
    "uitleg": "Alleen oneven cijfers in de grijze vakken."
  },
  {
    "id": "sudoku-met-ongelijke-blokken",
    "naam": "Sudoku met ongelijke blokken",
    "icoon": "🧩",
    "uitleg": "Sudoku-variant: de blokken zijn geen vierkanten."
  },
  {
    "id": "sudoku-met-optellen",
    "naam": "Sudoku met optellen",
    "icoon": "➕",
    "uitleg": "Sudoku-variant: de blokken moeten ook een som kloppen."
  },
  {
    "id": "sudoku-met-paren",
    "naam": "Sudoku met paren",
    "icoon": "🧩",
    "uitleg": "Sudoku-variant: aangrenzende paren hebben een vaste verhouding."
  },
  {
    "id": "sudoku-met-pijlen",
    "naam": "Sudoku met pijlen",
    "icoon": "➡️",
    "uitleg": "Sudoku-variant: een pijl geeft aan waar de som heen wijst."
  },
  {
    "id": "sudoku-met-sommen-sanmo",
    "naam": "Sudoku met sommen (Sanmo)",
    "icoon": "➕",
    "uitleg": "Vul sommen in het rooster in."
  },
  {
    "id": "sudoku-met-somstreepjes",
    "naam": "Sudoku met somstreepjes",
    "icoon": "➗",
    "uitleg": "Sudoku-variant: zoals sudoku met verschil, maar dan met grotere stappen."
  },
  {
    "id": "sudoku-met-thermometers",
    "naam": "Sudoku met thermometers",
    "icoon": "🌡️",
    "uitleg": "Sudoku-variant: langs een thermometer loopt het cijfer op."
  },
  {
    "id": "sudoku-met-tussenpozen",
    "naam": "Sudoku met tussenpozen",
    "icoon": "📏",
    "uitleg": "Sudoku-variant: tussen twee aangrenzende cijfers zit een vast verschil."
  },
  {
    "id": "sudoku-met-vermenigvuldigen",
    "naam": "Sudoku met vermenigvuldigen",
    "icoon": "✖️",
    "uitleg": "Sudoku-variant: de blokken moeten ook een product kloppen."
  },
  {
    "id": "sudoku-met-verschil",
    "naam": "Sudoku met verschil",
    "icoon": "↔️",
    "uitleg": "Sudoku-variant: vakjes met een streepje verschillen precies een."
  },
  {
    "id": "sudoku-samen",
    "naam": "Sudoku samen",
    "icoon": "🤝",
    "uitleg": "Twee spelers om de beurt op één bord."
  },
  {
    "id": "sudoku-samen-oplossen",
    "naam": "Sudoku samen oplossen",
    "icoon": "🧩",
    "uitleg": "Sudoku-variant: het rooster los je met zijn tweeën op, om de beurt een cijfer."
  },
  {
    "id": "sudoku-tegen-de-klok",
    "naam": "Sudoku tegen de klok",
    "icoon": "⏱️",
    "uitleg": "Tien minuten voor een hele sudoku."
  },
  {
    "id": "sudoku-van-4x4-voor-beginners",
    "naam": "Sudoku van 4x4 voor beginners",
    "icoon": "🧩",
    "uitleg": "Sudoku-variant: hulpvakjes maken het instappen makkelijk."
  },
  {
    "id": "sudoku-van-cijfers-onthouden",
    "naam": "Sudoku van cijfers onthouden",
    "icoon": "🔢",
    "uitleg": "Onthoud een rooster en vul het na."
  },
  {
    "id": "sudoku-van-de-dag",
    "naam": "Sudoku van de dag",
    "icoon": "📅",
    "uitleg": "Elke dag één."
  },
  {
    "id": "sudoku-voor-kinderen",
    "naam": "Sudoku voor kinderen",
    "icoon": "👶",
    "uitleg": "Met plaatjes in plaats van cijfers."
  },
  {
    "id": "sudoku-estafette",
    "naam": "Sudoku-estafette",
    "icoon": "🏁",
    "uitleg": "Elke ronde een andere moeilijkheid."
  },
  {
    "id": "sudoku-expert",
    "naam": "Sudoku-expert",
    "icoon": "🧠",
    "uitleg": "Alleen met de zwaarste technieken op te lossen."
  },
  {
    "id": "sudoku-expert-zonder-hulpvakjes",
    "naam": "Sudoku-expert zonder hulpvakjes",
    "icoon": "🧩",
    "uitleg": "Sudoku-variant: een rooster met zo weinig aanwijzingen als mogelijk."
  },
  {
    "id": "sudoku-torens",
    "naam": "Sudoku-torens",
    "icoon": "🏰",
    "uitleg": "Zichtlijnen van buitenaf."
  },
  {
    "id": "sudoku-trein",
    "naam": "Sudoku-trein",
    "icoon": "🚆",
    "uitleg": "Elke wagon een eigen vakje."
  },
  {
    "id": "thermo-sudoku",
    "naam": "Thermo sudoku",
    "icoon": "🌡",
    "uitleg": "Warmtemeters die oplopen."
  },
  {
    "id": "thermo-sudoku-9x9",
    "naam": "Thermo sudoku 9x9",
    "icoon": "🧩",
    "uitleg": "Sudoku-variant: thermometers lopen op van bol naar punt."
  },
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
