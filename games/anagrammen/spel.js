// Anagrammen -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "anagrammen-basis",
    "naam": "Anagrammen",
    "icoon": "🔣",
    "uitleg": "De letters staan door elkaar. Typ het Nederlandse woord. Zestig seconden."
  },
  {
    "id": "anagrammen-autosport",
    "naam": "Anagrammen: autosport",
    "icoon": "🔤",
    "uitleg": "Hussel de letters van woorden uit het thema autosport weer goed."
  },
  {
    "id": "anagrammen-balsporten",
    "naam": "Anagrammen: balsporten",
    "icoon": "🔀",
    "uitleg": "Hussel de letters van woorden uit het thema balsporten weer goed."
  },
  {
    "id": "anagrammen-beroepen",
    "naam": "Anagrammen: beroepen",
    "icoon": "🔤",
    "uitleg": "Hussel de letters van woorden uit het thema beroepen weer goed."
  },
  {
    "id": "anagrammen-boerderijdieren",
    "naam": "Anagrammen: boerderijdieren",
    "icoon": "🔣",
    "uitleg": "Hussel de letters van woorden uit het thema boerderijdieren weer goed."
  },
  {
    "id": "anagrammen-buitenspelen",
    "naam": "Anagrammen: buitenspelen",
    "icoon": "🔀",
    "uitleg": "Zet de gehusselde letters van woorden uit het thema buitenspelen weer goed."
  },
  {
    "id": "anagrammen-dieren",
    "naam": "Anagrammen: dieren",
    "icoon": "🔤",
    "uitleg": "Hussel de letters van woorden uit het thema dieren weer goed."
  },
  {
    "id": "anagrammen-feestdagen",
    "naam": "Anagrammen: feestdagen",
    "icoon": "🔀",
    "uitleg": "Hussel de letters van woorden uit het thema feestdagen weer goed."
  },
  {
    "id": "anagrammen-geld",
    "naam": "Anagrammen: geld",
    "icoon": "🔀",
    "uitleg": "Hussel de letters van woorden uit het thema geld weer goed."
  },
  {
    "id": "anagrammen-geschiedenis",
    "naam": "Anagrammen: geschiedenis",
    "icoon": "🔀",
    "uitleg": "Hussel de letters van woorden uit het thema geschiedenis weer goed."
  },
  {
    "id": "anagrammen-gevoelens",
    "naam": "Anagrammen: gevoelens",
    "icoon": "🔀",
    "uitleg": "Hussel de letters van woorden uit het thema gevoelens weer goed."
  },
  {
    "id": "anagrammen-huisdieren",
    "naam": "Anagrammen: huisdieren",
    "icoon": "🔀",
    "uitleg": "Hussel de letters van woorden uit het thema huisdieren weer goed."
  },
  {
    "id": "anagrammen-insecten",
    "naam": "Anagrammen: insecten",
    "icoon": "🔤",
    "uitleg": "Hussel de letters van woorden uit het thema insecten weer goed."
  },
  {
    "id": "anagrammen-kleding",
    "naam": "Anagrammen: kleding",
    "icoon": "🔤",
    "uitleg": "Hussel de letters van kledingwoorden weer goed."
  },
  {
    "id": "anagrammen-kunst",
    "naam": "Anagrammen: kunst",
    "icoon": "🔀",
    "uitleg": "Hussel de letters van woorden uit het thema kunst weer goed."
  },
  {
    "id": "anagrammen-landen",
    "naam": "Anagrammen: landen",
    "icoon": "🔠",
    "uitleg": "Hussel de letters van woorden uit het thema landen weer goed."
  },
  {
    "id": "anagrammen-muziek",
    "naam": "Anagrammen: muziek",
    "icoon": "🔀",
    "uitleg": "Hussel de letters van woorden uit het thema muziek weer goed."
  },
  {
    "id": "anagrammen-muziekinstrumenten",
    "naam": "Anagrammen: muziekinstrumenten",
    "icoon": "🔀",
    "uitleg": "Hussel de letters van woorden uit het thema muziekinstrumenten weer goed."
  },
  {
    "id": "anagrammen-planten",
    "naam": "Anagrammen: planten",
    "icoon": "🔤",
    "uitleg": "Hussel de letters van woorden uit het thema planten weer goed."
  },
  {
    "id": "anagrammen-reizen",
    "naam": "Anagrammen: reizen",
    "icoon": "🔤",
    "uitleg": "Hussel de letters van woorden uit het thema reizen weer goed."
  },
  {
    "id": "anagrammen-reptielen",
    "naam": "Anagrammen: reptielen",
    "icoon": "🔀",
    "uitleg": "Hussel de letters van woorden uit het thema reptielen weer goed."
  },
  {
    "id": "anagrammen-schoolspullen",
    "naam": "Anagrammen: schoolspullen",
    "icoon": "🔣",
    "uitleg": "Hussel de letters van woorden uit het thema schoolspullen weer goed."
  },
  {
    "id": "anagrammen-schoolvakken",
    "naam": "Anagrammen: schoolvakken",
    "icoon": "🔣",
    "uitleg": "Hussel de letters van woorden uit het thema schoolvakken weer goed."
  },
  {
    "id": "anagrammen-sport",
    "naam": "Anagrammen: sport",
    "icoon": "🔀",
    "uitleg": "Hussel de letters van woorden uit het thema sport weer goed."
  },
  {
    "id": "anagrammen-sprookjes",
    "naam": "Anagrammen: sprookjes",
    "icoon": "🔤",
    "uitleg": "Hussel de letters van woorden uit het thema sprookjes weer goed."
  },
  {
    "id": "anagrammen-techniek",
    "naam": "Anagrammen: techniek",
    "icoon": "🔀",
    "uitleg": "Hussel de letters van woorden uit het thema techniek weer goed."
  },
  {
    "id": "anagrammen-vervoer",
    "naam": "Anagrammen: vervoer",
    "icoon": "🔀",
    "uitleg": "Hussel de letters van woorden uit het thema vervoer weer goed."
  },
  {
    "id": "anagrammen-vissen",
    "naam": "Anagrammen: vissen",
    "icoon": "🔤",
    "uitleg": "Hussel de letters van woorden uit het thema vissen weer goed."
  },
  {
    "id": "anagrammen-vogels",
    "naam": "Anagrammen: vogels",
    "icoon": "🔤",
    "uitleg": "Hussel de letters van woorden uit het thema vogels weer goed."
  },
  {
    "id": "anagrammen-watersport",
    "naam": "Anagrammen: watersport",
    "icoon": "🔤",
    "uitleg": "Hussel de letters van woorden uit het thema watersport weer goed."
  },
  {
    "id": "anagrammen-wintersport",
    "naam": "Anagrammen: wintersport",
    "icoon": "🔀",
    "uitleg": "Hussel de letters van woorden uit het thema wintersport weer goed."
  },
  {
    "id": "anagrammen-zeedieren",
    "naam": "Anagrammen: zeedieren",
    "icoon": "🔀",
    "uitleg": "Hussel de letters van woorden uit het thema zeedieren weer goed."
  },
  {
    "id": "anagrammen-de-boerderij",
    "naam": "Anagrammen: de boerderij",
    "icoon": "🔀",
    "uitleg": "Hussel de letters van woorden uit het thema de boerderij weer goed."
  },
  {
    "id": "anagrammen-de-herfst",
    "naam": "Anagrammen: de herfst",
    "icoon": "🔀",
    "uitleg": "Hussel de letters van woorden uit het thema de herfst weer goed."
  },
  {
    "id": "anagrammen-de-keuken",
    "naam": "Anagrammen: de keuken",
    "icoon": "🔣",
    "uitleg": "Hussel de letters van woorden uit het thema de keuken weer goed."
  },
  {
    "id": "anagrammen-de-lente",
    "naam": "Anagrammen: de lente",
    "icoon": "🔀",
    "uitleg": "Hussel de letters van woorden uit het thema de lente weer goed."
  },
  {
    "id": "anagrammen-de-ruimte",
    "naam": "Anagrammen: de ruimte",
    "icoon": "🔀",
    "uitleg": "Zet de gehusselde letters van woorden uit het thema de ruimte weer goed."
  },
  {
    "id": "anagrammen-de-winter",
    "naam": "Anagrammen: de winter",
    "icoon": "🔀",
    "uitleg": "Hussel de letters van woorden uit het thema de winter weer goed."
  },
  {
    "id": "anagrammen-de-zomer",
    "naam": "Anagrammen: de zomer",
    "icoon": "🔀",
    "uitleg": "Hussel de letters van woorden uit het thema de zomer weer goed."
  },
  {
    "id": "anagrammen-het-lichaam",
    "naam": "Anagrammen: het lichaam",
    "icoon": "🔀",
    "uitleg": "Hussel de letters van woorden uit het thema het lichaam weer goed."
  },
  {
    "id": "anagrammen-wilde-dieren",
    "naam": "Anagrammen: wilde dieren",
    "icoon": "🔣",
    "uitleg": "Hussel de letters van woorden uit het thema wilde dieren weer goed."
  },
  {
    "id": "anagrammen-eten-en-drinken",
    "naam": "Anagrammen: eten en drinken",
    "icoon": "🔤",
    "uitleg": "Hussel de letters van woorden uit het thema eten en drinken weer goed."
  },
  {
    "id": "anagrammen-feest-en-taart",
    "naam": "Anagrammen: feest en taart",
    "icoon": "🔀",
    "uitleg": "Hussel de letters van woorden uit het thema feest en taart weer goed."
  },
  {
    "id": "anagrammen-film-en-televisie",
    "naam": "Anagrammen: film en televisie",
    "icoon": "🔤",
    "uitleg": "Hussel de letters van woorden uit het thema film en televisie weer goed."
  },
  {
    "id": "anagrammen-huis-en-tuin",
    "naam": "Anagrammen: huis en tuin",
    "icoon": "🔤",
    "uitleg": "Hussel de letters van woorden uit het thema huis en tuin weer goed."
  },
  {
    "id": "anagrammen-kleuren-en-vormen",
    "naam": "Anagrammen: kleuren en vormen",
    "icoon": "🔤",
    "uitleg": "Hussel de letters van woorden uit het thema kleuren en vormen weer goed."
  },
  {
    "id": "anagrammen-provincies-en-steden",
    "naam": "Anagrammen: provincies en steden",
    "icoon": "🔀",
    "uitleg": "Hussel de letters van woorden uit het thema provincies en steden weer goed."
  },
  {
    "id": "anagrammen-weer-en-seizoenen",
    "naam": "Anagrammen: weer en seizoenen",
    "icoon": "🔀",
    "uitleg": "Hussel de letters van woorden uit het thema weer en seizoenen weer goed."
  },
  {
    "id": "anagrammen-bij-ons-in-nederland",
    "naam": "Anagrammen: bij ons in Nederland",
    "icoon": "🔀",
    "uitleg": "Hussel de letters van woorden uit het thema bij ons in Nederland weer goed."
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
