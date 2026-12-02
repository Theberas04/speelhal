// Woorden sorteren -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "woorden-sorteren-autosport",
    "naam": "Woorden sorteren: autosport",
    "icoon": "🗂️",
    "uitleg": "Sleep de woorden uit autosport naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-balsporten",
    "naam": "Woorden sorteren: balsporten",
    "icoon": "🗂️",
    "uitleg": "Sleep de woorden uit balsporten naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-beroepen",
    "naam": "Woorden sorteren: beroepen",
    "icoon": "🗂️",
    "uitleg": "Sleep de woorden uit beroepen naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-boerderijdieren",
    "naam": "Woorden sorteren: boerderijdieren",
    "icoon": "🗂",
    "uitleg": "Sleep de woorden uit boerderijdieren naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-buitenspelen",
    "naam": "Woorden sorteren: buitenspelen",
    "icoon": "🗂",
    "uitleg": "Tik een woord en dan de groep waar het bij hoort."
  },
  {
    "id": "woorden-sorteren-dieren",
    "naam": "Woorden sorteren: dieren",
    "icoon": "🗂️",
    "uitleg": "Sleep de woorden uit dieren naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-feestdagen",
    "naam": "Woorden sorteren: feestdagen",
    "icoon": "🗂️",
    "uitleg": "Sleep de woorden uit feestdagen naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-geld",
    "naam": "Woorden sorteren: geld",
    "icoon": "🔤",
    "uitleg": "Sleep de woorden uit geld naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-geschiedenis",
    "naam": "Woorden sorteren: geschiedenis",
    "icoon": "🗂️",
    "uitleg": "Sleep de woorden uit geschiedenis naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-gevoelens",
    "naam": "Woorden sorteren: gevoelens",
    "icoon": "🗂️",
    "uitleg": "Sleep de woorden uit gevoelens naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-huisdieren",
    "naam": "Woorden sorteren: huisdieren",
    "icoon": "🗂️",
    "uitleg": "Sleep de woorden uit huisdieren naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-insecten",
    "naam": "Woorden sorteren: insecten",
    "icoon": "🗂️",
    "uitleg": "Sleep de woorden uit insecten naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-kleding",
    "naam": "Woorden sorteren: kleding",
    "icoon": "🗂️",
    "uitleg": "Kies bij elk kledingwoord de juiste groep."
  },
  {
    "id": "woorden-sorteren-kunst",
    "naam": "Woorden sorteren: kunst",
    "icoon": "🗂️",
    "uitleg": "Sleep de woorden uit kunst naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-landen",
    "naam": "Woorden sorteren: landen",
    "icoon": "🗂️",
    "uitleg": "Sleep de woorden uit landen naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-muziek",
    "naam": "Woorden sorteren: muziek",
    "icoon": "🎼",
    "uitleg": "Sleep de woorden uit muziek naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-muziekinstrumenten",
    "naam": "Woorden sorteren: muziekinstrumenten",
    "icoon": "🗂️",
    "uitleg": "Sleep de woorden uit muziekinstrumenten naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-planten",
    "naam": "Woorden sorteren: planten",
    "icoon": "🗂️",
    "uitleg": "Sleep de woorden uit planten naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-reizen",
    "naam": "Woorden sorteren: reizen",
    "icoon": "🔤",
    "uitleg": "Sleep de woorden uit reizen naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-reptielen",
    "naam": "Woorden sorteren: reptielen",
    "icoon": "🗂️",
    "uitleg": "Sleep de woorden uit reptielen naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-schoolspullen",
    "naam": "Woorden sorteren: schoolspullen",
    "icoon": "🗂",
    "uitleg": "Sleep de woorden uit schoolspullen naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-schoolvakken",
    "naam": "Woorden sorteren: schoolvakken",
    "icoon": "🗂",
    "uitleg": "Sleep de woorden uit schoolvakken naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-sport",
    "naam": "Woorden sorteren: sport",
    "icoon": "🗂️",
    "uitleg": "Sleep de woorden uit sport naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-sprookjes",
    "naam": "Woorden sorteren: sprookjes",
    "icoon": "🔤",
    "uitleg": "Sleep de woorden uit sprookjes naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-techniek",
    "naam": "Woorden sorteren: techniek",
    "icoon": "🔤",
    "uitleg": "Sleep de woorden uit techniek naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-vervoer",
    "naam": "Woorden sorteren: vervoer",
    "icoon": "🚗",
    "uitleg": "Sleep de woorden uit vervoer naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-vissen",
    "naam": "Woorden sorteren: vissen",
    "icoon": "🗂️",
    "uitleg": "Sleep de woorden uit vissen naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-vogels",
    "naam": "Woorden sorteren: vogels",
    "icoon": "🗂️",
    "uitleg": "Sleep de woorden uit vogels naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-watersport",
    "naam": "Woorden sorteren: watersport",
    "icoon": "🗂️",
    "uitleg": "Sleep de woorden uit watersport naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-wintersport",
    "naam": "Woorden sorteren: wintersport",
    "icoon": "🗂️",
    "uitleg": "Sleep de woorden uit wintersport naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-zeedieren",
    "naam": "Woorden sorteren: zeedieren",
    "icoon": "🗂️",
    "uitleg": "Sleep de woorden uit zeedieren naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-de-boerderij",
    "naam": "Woorden sorteren: de boerderij",
    "icoon": "🗂️",
    "uitleg": "Sleep de woorden uit de boerderij naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-de-herfst",
    "naam": "Woorden sorteren: de herfst",
    "icoon": "🗂️",
    "uitleg": "Sleep de woorden uit de herfst naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-de-keuken",
    "naam": "Woorden sorteren: de keuken",
    "icoon": "🗂",
    "uitleg": "Tik een woord en dan de groep waar het bij hoort."
  },
  {
    "id": "woorden-sorteren-de-lente",
    "naam": "Woorden sorteren: de lente",
    "icoon": "🗂️",
    "uitleg": "Sleep de woorden uit de lente naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-de-ruimte",
    "naam": "Woorden sorteren: de ruimte",
    "icoon": "🗂",
    "uitleg": "Tik een woord en dan de groep waar het bij hoort."
  },
  {
    "id": "woorden-sorteren-de-winter",
    "naam": "Woorden sorteren: de winter",
    "icoon": "🗂️",
    "uitleg": "Sleep de woorden uit de winter naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-de-zomer",
    "naam": "Woorden sorteren: de zomer",
    "icoon": "🗂️",
    "uitleg": "Sleep de woorden uit de zomer naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-het-lichaam",
    "naam": "Woorden sorteren: het lichaam",
    "icoon": "🗂️",
    "uitleg": "Sleep de woorden uit het lichaam naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-wilde-dieren",
    "naam": "Woorden sorteren: wilde dieren",
    "icoon": "🗂",
    "uitleg": "Sleep de woorden uit wilde dieren naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-eten-en-drinken",
    "naam": "Woorden sorteren: eten en drinken",
    "icoon": "🗂",
    "uitleg": "Sleep de woorden uit eten en drinken naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-feest-en-taart",
    "naam": "Woorden sorteren: feest en taart",
    "icoon": "🗂️",
    "uitleg": "Sleep de woorden uit feest en taart naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-film-en-televisie",
    "naam": "Woorden sorteren: film en televisie",
    "icoon": "🗂️",
    "uitleg": "Sleep de woorden uit film en televisie naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-huis-en-tuin",
    "naam": "Woorden sorteren: huis en tuin",
    "icoon": "🗃",
    "uitleg": "Sleep de woorden uit huis en tuin naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-kleuren-en-vormen",
    "naam": "Woorden sorteren: kleuren en vormen",
    "icoon": "🗂️",
    "uitleg": "Sleep de woorden uit kleuren en vormen naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-provincies-en-steden",
    "naam": "Woorden sorteren: provincies en steden",
    "icoon": "📦",
    "uitleg": "Sleep de woorden uit provincies en steden naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-weer-en-seizoenen",
    "naam": "Woorden sorteren: weer en seizoenen",
    "icoon": "🗂️",
    "uitleg": "Sleep de woorden uit weer en seizoenen naar de juiste groep."
  },
  {
    "id": "woorden-sorteren-bij-ons-in-nederland",
    "naam": "Woorden sorteren: bij ons in Nederland",
    "icoon": "📦",
    "uitleg": "Sleep de woorden uit bij ons in Nederland naar de juiste groep."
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
