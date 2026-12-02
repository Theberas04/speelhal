// Quiz -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "landenquiz-europa",
    "naam": "Landenquiz Europa",
    "icoon": "🧭",
    "uitleg": "Noem het land bij de omschrijving."
  },
  {
    "id": "logiquiz-4x4",
    "naam": "Logiquiz 4×4",
    "icoon": "🧩",
    "uitleg": "Vier huizen, vier namen en vier dieren. Vul de tabel zó in dat elke aanwijzing klopt."
  },
  {
    "id": "logiquiz-6x6",
    "naam": "Logiquiz 6×6",
    "icoon": "🧩",
    "uitleg": "Zes mensen, zes huizen en zes huisdieren. Combineer de aanwijzingen tot één oplossing."
  },
  {
    "id": "logiquiz-met-beroepen",
    "naam": "Logiquiz met beroepen",
    "icoon": "👷",
    "uitleg": "Wie doet wat?"
  },
  {
    "id": "logiquiz-met-huizen",
    "naam": "Logiquiz met huizen",
    "icoon": "🏠",
    "uitleg": "Wie woont waar?"
  },
  {
    "id": "snelle-quiz",
    "naam": "Snelle quiz",
    "icoon": "⚡",
    "uitleg": "Kies het juiste antwoord zo snel als kan."
  },
  {
    "id": "taalquiz-aan-elkaar-of-los",
    "naam": "Taalquiz: aan elkaar of los",
    "icoon": "🔗",
    "uitleg": "Groene thee of groenetee?"
  },
  {
    "id": "taalquiz-afkortingen",
    "naam": "Taalquiz: afkortingen",
    "icoon": "🔤",
    "uitleg": "Wat betekent bijv.?"
  },
  {
    "id": "taalquiz-bijvoeglijke-naamwoorden",
    "naam": "Taalquiz: bijvoeglijke naamwoorden",
    "icoon": "🎨",
    "uitleg": "Hoe is het?"
  },
  {
    "id": "taalquiz-getallen-in-woorden",
    "naam": "Taalquiz: getallen in woorden",
    "icoon": "🔢",
    "uitleg": "Schrijf het getal uit."
  },
  {
    "id": "taalquiz-hoe-zeg-je-dat",
    "naam": "Taalquiz: hoe zeg je dat?",
    "icoon": "❓",
    "uitleg": "Kies de netste formulering."
  },
  {
    "id": "taalquiz-hoofdletters",
    "naam": "Taalquiz: hoofdletters",
    "icoon": "🔠",
    "uitleg": "Wat schrijf je groot?"
  },
  {
    "id": "taalquiz-hulpwerkwoorden",
    "naam": "Taalquiz: hulpwerkwoorden",
    "icoon": "🤝",
    "uitleg": "Hebben, zijn, worden."
  },
  {
    "id": "taalquiz-koppelteken",
    "naam": "Taalquiz: koppelteken",
    "icoon": "➖",
    "uitleg": "Wanneer een streepje?"
  },
  {
    "id": "taalquiz-leestekens",
    "naam": "Taalquiz: leestekens",
    "icoon": "💬",
    "uitleg": "Waar horen de komma's?"
  },
  {
    "id": "taalquiz-meervoud-of-enkelvoud",
    "naam": "Taalquiz: meervoud of enkelvoud",
    "icoon": "📚",
    "uitleg": "Kies de juiste vorm."
  },
  {
    "id": "taalquiz-samenstellingen-met-streepje",
    "naam": "Taalquiz: samenstellingen met streepje",
    "icoon": "✂",
    "uitleg": "Niet-bestaand of niet bestaand?"
  },
  {
    "id": "taalquiz-sterke-werkwoorden",
    "naam": "Taalquiz: sterke werkwoorden",
    "icoon": "💪",
    "uitleg": "Loop, liep, gelopen."
  },
  {
    "id": "taalquiz-synoniemen-van-gevoelens",
    "naam": "Taalquiz: synoniemen van gevoelens",
    "icoon": "😊",
    "uitleg": "Blij, verdrietig, boos."
  },
  {
    "id": "taalquiz-trappen-van-vergelijking",
    "naam": "Taalquiz: trappen van vergelijking",
    "icoon": "📈",
    "uitleg": "Goed, beter, best."
  },
  {
    "id": "taalquiz-tussenletters",
    "naam": "Taalquiz: tussenletters",
    "icoon": "🧵",
    "uitleg": "Hondenbelasting of hondbelasting?"
  },
  {
    "id": "taalquiz-verkleinwoord",
    "naam": "Taalquiz: verkleinwoord",
    "icoon": "🐣",
    "uitleg": "Maak het klein."
  },
  {
    "id": "taalquiz-voegwoorden",
    "naam": "Taalquiz: voegwoorden",
    "icoon": "🔗",
    "uitleg": "En, maar, want, omdat."
  },
  {
    "id": "taalquiz-voorzetsels",
    "naam": "Taalquiz: voorzetsels",
    "icoon": "📍",
    "uitleg": "In, op, achter, naast."
  },
  {
    "id": "taalquiz-welk-woord-is-goed-gespeld",
    "naam": "Taalquiz: welk woord is goed gespeld?",
    "icoon": "📝",
    "uitleg": "Twee woorden, één is goed."
  },
  {
    "id": "taalquiz-werkwoord-vervoegen",
    "naam": "Taalquiz: werkwoord vervoegen",
    "icoon": "📖",
    "uitleg": "Ik, jij, wij."
  },
  {
    "id": "taalquiz-woorden-met-au-of-ou",
    "naam": "Taalquiz: woorden met au of ou",
    "icoon": "🌲",
    "uitleg": "Lauw of flauw?"
  },
  {
    "id": "taalquiz-woorden-met-g-of-ch",
    "naam": "Taalquiz: woorden met g of ch",
    "icoon": "👅",
    "uitleg": "Ligt of licht?"
  },
  {
    "id": "taalquiz-woorden-met-ie-of-ei",
    "naam": "Taalquiz: woorden met ie of ei",
    "icoon": "👁",
    "uitleg": "De bekende valkuil."
  },
  {
    "id": "taalquiz-woorden-met-ij-of-ei",
    "naam": "Taalquiz: woorden met ij of ei",
    "icoon": "💡",
    "uitleg": "Rijm of rijm?"
  },
  {
    "id": "weetjesquiz",
    "naam": "Weetjesquiz",
    "icoon": "💡",
    "uitleg": "Kies het juiste antwoord uit de weetjes."
  },
  {
    "id": "quiz-autosport",
    "naam": "Quiz: autosport",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over autosport."
  },
  {
    "id": "quiz-balsporten",
    "naam": "Quiz: balsporten",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over balsporten."
  },
  {
    "id": "quiz-beroepen",
    "naam": "Quiz: beroepen",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over beroepen."
  },
  {
    "id": "quiz-boerderijdieren",
    "naam": "Quiz: boerderijdieren",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over boerderijdieren."
  },
  {
    "id": "quiz-buitenspelen",
    "naam": "Quiz: buitenspelen",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over buitenspelen."
  },
  {
    "id": "quiz-dieren",
    "naam": "Quiz: dieren",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over dieren."
  },
  {
    "id": "quiz-feestdagen",
    "naam": "Quiz: feestdagen",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over feestdagen."
  },
  {
    "id": "quiz-geld",
    "naam": "Quiz: geld",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over geld."
  },
  {
    "id": "quiz-geschiedenis",
    "naam": "Quiz: geschiedenis",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over geschiedenis."
  },
  {
    "id": "quiz-gevoelens",
    "naam": "Quiz: gevoelens",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over gevoelens."
  },
  {
    "id": "quiz-huisdieren",
    "naam": "Quiz: huisdieren",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over huisdieren."
  },
  {
    "id": "quiz-insecten",
    "naam": "Quiz: insecten",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over insecten."
  },
  {
    "id": "quiz-kleding",
    "naam": "Quiz: kleding",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over kleding."
  },
  {
    "id": "quiz-kunst",
    "naam": "Quiz: kunst",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over kunst."
  },
  {
    "id": "quiz-landen",
    "naam": "Quiz: landen",
    "icoon": "🗺️",
    "uitleg": "Tien meerkeuzevragen over landen."
  },
  {
    "id": "quiz-muziek",
    "naam": "Quiz: muziek",
    "icoon": "🎵",
    "uitleg": "Tien meerkeuzevragen over muziek."
  },
  {
    "id": "quiz-muziekinstrumenten",
    "naam": "Quiz: muziekinstrumenten",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over muziekinstrumenten."
  },
  {
    "id": "quiz-planten",
    "naam": "Quiz: planten",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over planten."
  },
  {
    "id": "quiz-reizen",
    "naam": "Quiz: reizen",
    "icoon": "🔤",
    "uitleg": "Tien meerkeuzevragen over reizen."
  },
  {
    "id": "quiz-reptielen",
    "naam": "Quiz: reptielen",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over reptielen."
  },
  {
    "id": "quiz-schoolspullen",
    "naam": "Quiz: schoolspullen",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over schoolspullen."
  },
  {
    "id": "quiz-schoolvakken",
    "naam": "Quiz: schoolvakken",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over schoolvakken."
  },
  {
    "id": "quiz-sport",
    "naam": "Quiz: sport",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over sport."
  },
  {
    "id": "quiz-sprookjes",
    "naam": "Quiz: sprookjes",
    "icoon": "🔤",
    "uitleg": "Tien meerkeuzevragen over sprookjes."
  },
  {
    "id": "quiz-techniek",
    "naam": "Quiz: techniek",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over techniek."
  },
  {
    "id": "quiz-vervoer",
    "naam": "Quiz: vervoer",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over vervoer."
  },
  {
    "id": "quiz-vissen",
    "naam": "Quiz: vissen",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over vissen."
  },
  {
    "id": "quiz-vogels",
    "naam": "Quiz: vogels",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over vogels."
  },
  {
    "id": "quiz-watersport",
    "naam": "Quiz: watersport",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over watersport."
  },
  {
    "id": "quiz-wintersport",
    "naam": "Quiz: wintersport",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over wintersport."
  },
  {
    "id": "quiz-zeedieren",
    "naam": "Quiz: zeedieren",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over zeedieren."
  },
  {
    "id": "quiz-de-boerderij",
    "naam": "Quiz: de boerderij",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over de boerderij."
  },
  {
    "id": "quiz-de-herfst",
    "naam": "Quiz: de herfst",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over de herfst."
  },
  {
    "id": "quiz-de-keuken",
    "naam": "Quiz: de keuken",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over het thema de keuken."
  },
  {
    "id": "quiz-de-lente",
    "naam": "Quiz: de lente",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over de lente."
  },
  {
    "id": "quiz-de-ruimte",
    "naam": "Quiz: de ruimte",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over het thema de ruimte."
  },
  {
    "id": "quiz-de-winter",
    "naam": "Quiz: de winter",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over de winter."
  },
  {
    "id": "quiz-de-zomer",
    "naam": "Quiz: de zomer",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over de zomer."
  },
  {
    "id": "quiz-het-lichaam",
    "naam": "Quiz: het lichaam",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over het lichaam."
  },
  {
    "id": "quiz-wilde-dieren",
    "naam": "Quiz: wilde dieren",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over wilde dieren."
  },
  {
    "id": "quiz-eten-en-drinken",
    "naam": "Quiz: eten en drinken",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over eten en drinken."
  },
  {
    "id": "quiz-feest-en-taart",
    "naam": "Quiz: feest en taart",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over feest en taart."
  },
  {
    "id": "quiz-film-en-televisie",
    "naam": "Quiz: film en televisie",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over film en televisie."
  },
  {
    "id": "quiz-huis-en-tuin",
    "naam": "Quiz: huis en tuin",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over huis en tuin."
  },
  {
    "id": "quiz-kleuren-en-vormen",
    "naam": "Quiz: kleuren en vormen",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over kleuren en vormen."
  },
  {
    "id": "quiz-provincies-en-steden",
    "naam": "Quiz: provincies en steden",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over provincies en steden."
  },
  {
    "id": "quiz-weer-en-seizoenen",
    "naam": "Quiz: weer en seizoenen",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over weer en seizoenen."
  },
  {
    "id": "quiz-bij-ons-in-nederland",
    "naam": "Quiz: bij ons in Nederland",
    "icoon": "❓",
    "uitleg": "Tien meerkeuzevragen over bij ons in Nederland."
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
