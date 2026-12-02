// Kruiswoordpuzzel -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "kruiswoordpuzzel-autosport",
    "naam": "Kruiswoordpuzzel: autosport",
    "icoon": "📝",
    "uitleg": "Vul de woorden uit het thema autosport in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-balsporten",
    "naam": "Kruiswoordpuzzel: balsporten",
    "icoon": "📋",
    "uitleg": "Vul de woorden uit het thema balsporten in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-beroepen",
    "naam": "Kruiswoordpuzzel: beroepen",
    "icoon": "📝",
    "uitleg": "Vul de woorden uit het thema beroepen in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-boerderijdieren",
    "naam": "Kruiswoordpuzzel: boerderijdieren",
    "icoon": "⬜",
    "uitleg": "Vul de woorden uit het thema boerderijdieren in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-buitenspelen",
    "naam": "Kruiswoordpuzzel: buitenspelen",
    "icoon": "🧩",
    "uitleg": "Vul de woorden uit het thema buitenspelen in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-dieren",
    "naam": "Kruiswoordpuzzel: dieren",
    "icoon": "🔤",
    "uitleg": "Vul de woorden uit het thema dieren in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-feestdagen",
    "naam": "Kruiswoordpuzzel: feestdagen",
    "icoon": "🧩",
    "uitleg": "Vul de woorden uit het thema feestdagen in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-geld",
    "naam": "Kruiswoordpuzzel: geld",
    "icoon": "⬜",
    "uitleg": "Vul de woorden uit het thema geld in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-geschiedenis",
    "naam": "Kruiswoordpuzzel: geschiedenis",
    "icoon": "⬜",
    "uitleg": "Vul de woorden uit het thema geschiedenis in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-gevoelens",
    "naam": "Kruiswoordpuzzel: gevoelens",
    "icoon": "🧩",
    "uitleg": "Vul de woorden uit het thema gevoelens in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-huisdieren",
    "naam": "Kruiswoordpuzzel: huisdieren",
    "icoon": "🧩",
    "uitleg": "Vul de woorden uit het thema huisdieren in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-insecten",
    "naam": "Kruiswoordpuzzel: insecten",
    "icoon": "🔤",
    "uitleg": "Vul de woorden uit het thema insecten in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-kleding",
    "naam": "Kruiswoordpuzzel: kleding",
    "icoon": "🔠",
    "uitleg": "Vul de kledingwoorden in het rooster met behulp van de omschrijvingen."
  },
  {
    "id": "kruiswoordpuzzel-kunst",
    "naam": "Kruiswoordpuzzel: kunst",
    "icoon": "🧩",
    "uitleg": "Vul de woorden uit het thema kunst in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-landen",
    "naam": "Kruiswoordpuzzel: landen",
    "icoon": "⬜",
    "uitleg": "Vul de woorden uit het thema landen in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-muziek",
    "naam": "Kruiswoordpuzzel: muziek",
    "icoon": "🧩",
    "uitleg": "Vul de woorden uit het thema muziek in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-muziekinstrumenten",
    "naam": "Kruiswoordpuzzel: muziekinstrumenten",
    "icoon": "⬜",
    "uitleg": "Vul de woorden uit het thema muziekinstrumenten in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-planten",
    "naam": "Kruiswoordpuzzel: planten",
    "icoon": "🧩",
    "uitleg": "Vul de woorden uit het thema planten in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-reizen",
    "naam": "Kruiswoordpuzzel: reizen",
    "icoon": "🔤",
    "uitleg": "Vul de woorden uit het thema reizen in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-reptielen",
    "naam": "Kruiswoordpuzzel: reptielen",
    "icoon": "🧩",
    "uitleg": "Vul de woorden uit het thema reptielen in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-schoolspullen",
    "naam": "Kruiswoordpuzzel: schoolspullen",
    "icoon": "⬜",
    "uitleg": "Vul de woorden uit het thema schoolspullen in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-schoolvakken",
    "naam": "Kruiswoordpuzzel: schoolvakken",
    "icoon": "⬜",
    "uitleg": "Vul de woorden uit het thema schoolvakken in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-sport",
    "naam": "Kruiswoordpuzzel: sport",
    "icoon": "📋",
    "uitleg": "Vul de woorden uit het thema sport in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-sprookjes",
    "naam": "Kruiswoordpuzzel: sprookjes",
    "icoon": "🔤",
    "uitleg": "Vul de woorden uit het thema sprookjes in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-techniek",
    "naam": "Kruiswoordpuzzel: techniek",
    "icoon": "⬜",
    "uitleg": "Vul de woorden uit het thema techniek in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-vervoer",
    "naam": "Kruiswoordpuzzel: vervoer",
    "icoon": "🧩",
    "uitleg": "Vul de woorden uit het thema vervoer in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-vissen",
    "naam": "Kruiswoordpuzzel: vissen",
    "icoon": "🔤",
    "uitleg": "Vul de woorden uit het thema vissen in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-vogels",
    "naam": "Kruiswoordpuzzel: vogels",
    "icoon": "🔤",
    "uitleg": "Vul de woorden uit het thema vogels in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-watersport",
    "naam": "Kruiswoordpuzzel: watersport",
    "icoon": "📝",
    "uitleg": "Vul de woorden uit het thema watersport in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-wintersport",
    "naam": "Kruiswoordpuzzel: wintersport",
    "icoon": "⬜",
    "uitleg": "Vul de woorden uit het thema wintersport in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-zeedieren",
    "naam": "Kruiswoordpuzzel: zeedieren",
    "icoon": "🧩",
    "uitleg": "Vul de woorden uit het thema zeedieren in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-de-boerderij",
    "naam": "Kruiswoordpuzzel: de boerderij",
    "icoon": "⬜",
    "uitleg": "Vul de woorden uit het thema de boerderij in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-de-herfst",
    "naam": "Kruiswoordpuzzel: de herfst",
    "icoon": "🧩",
    "uitleg": "Vul de woorden uit het thema de herfst in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-de-keuken",
    "naam": "Kruiswoordpuzzel: de keuken",
    "icoon": "⬜",
    "uitleg": "Vul de woorden uit het thema de keuken in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-de-lente",
    "naam": "Kruiswoordpuzzel: de lente",
    "icoon": "🧩",
    "uitleg": "Vul de woorden uit het thema de lente in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-de-ruimte",
    "naam": "Kruiswoordpuzzel: de ruimte",
    "icoon": "🧩",
    "uitleg": "Vul de woorden uit het thema de ruimte in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-de-winter",
    "naam": "Kruiswoordpuzzel: de winter",
    "icoon": "🧩",
    "uitleg": "Vul de woorden uit het thema de winter in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-de-zomer",
    "naam": "Kruiswoordpuzzel: de zomer",
    "icoon": "📋",
    "uitleg": "Vul de woorden uit het thema de zomer in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-het-lichaam",
    "naam": "Kruiswoordpuzzel: het lichaam",
    "icoon": "🧩",
    "uitleg": "Vul de woorden uit het thema het lichaam in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-wilde-dieren",
    "naam": "Kruiswoordpuzzel: wilde dieren",
    "icoon": "⬜",
    "uitleg": "Vul de woorden uit het thema wilde dieren in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-eten-en-drinken",
    "naam": "Kruiswoordpuzzel: eten en drinken",
    "icoon": "⬛",
    "uitleg": "Vul de woorden uit het thema eten en drinken in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-feest-en-taart",
    "naam": "Kruiswoordpuzzel: feest en taart",
    "icoon": "📋",
    "uitleg": "Vul de woorden uit het thema feest en taart in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-film-en-televisie",
    "naam": "Kruiswoordpuzzel: film en televisie",
    "icoon": "🔤",
    "uitleg": "Vul de woorden uit het thema film en televisie in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-huis-en-tuin",
    "naam": "Kruiswoordpuzzel: huis en tuin",
    "icoon": "🧩",
    "uitleg": "Vul de woorden uit het thema huis en tuin in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-kleuren-en-vormen",
    "naam": "Kruiswoordpuzzel: kleuren en vormen",
    "icoon": "🧩",
    "uitleg": "Vul de woorden uit het thema kleuren en vormen in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-provincies-en-steden",
    "naam": "Kruiswoordpuzzel: provincies en steden",
    "icoon": "➕",
    "uitleg": "Vul de woorden uit het thema provincies en steden in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-weer-en-seizoenen",
    "naam": "Kruiswoordpuzzel: weer en seizoenen",
    "icoon": "🧩",
    "uitleg": "Vul de woorden uit het thema weer en seizoenen in het rooster."
  },
  {
    "id": "kruiswoordpuzzel-bij-ons-in-nederland",
    "naam": "Kruiswoordpuzzel: bij ons in Nederland",
    "icoon": "➕",
    "uitleg": "Vul de woorden uit het thema bij ons in Nederland in het rooster."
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
