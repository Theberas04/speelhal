// Zinnen maken -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "zinnen-maken-autosport",
    "naam": "Zinnen maken: autosport",
    "icoon": "✍️",
    "uitleg": "Maak zinnen met de woorden uit het thema autosport."
  },
  {
    "id": "zinnen-maken-balsporten",
    "naam": "Zinnen maken: balsporten",
    "icoon": "💬",
    "uitleg": "Maak zinnen met de woorden uit het thema balsporten."
  },
  {
    "id": "zinnen-maken-beroepen",
    "naam": "Zinnen maken: beroepen",
    "icoon": "✍️",
    "uitleg": "Maak zinnen met de woorden uit het thema beroepen."
  },
  {
    "id": "zinnen-maken-boerderijdieren",
    "naam": "Zinnen maken: boerderijdieren",
    "icoon": "📝",
    "uitleg": "Maak zinnen met de woorden uit het thema boerderijdieren."
  },
  {
    "id": "zinnen-maken-buitenspelen",
    "naam": "Zinnen maken: buitenspelen",
    "icoon": "💬",
    "uitleg": "Zet de woorden in de goede volgorde en maak de zin."
  },
  {
    "id": "zinnen-maken-dieren",
    "naam": "Zinnen maken: dieren",
    "icoon": "📝",
    "uitleg": "Maak zinnen met de woorden uit het thema dieren."
  },
  {
    "id": "zinnen-maken-feestdagen",
    "naam": "Zinnen maken: feestdagen",
    "icoon": "📝",
    "uitleg": "Maak zinnen met de woorden uit het thema feestdagen."
  },
  {
    "id": "zinnen-maken-geld",
    "naam": "Zinnen maken: geld",
    "icoon": "🔤",
    "uitleg": "Maak zinnen met de woorden uit het thema geld."
  },
  {
    "id": "zinnen-maken-geschiedenis",
    "naam": "Zinnen maken: geschiedenis",
    "icoon": "🧩",
    "uitleg": "Maak zinnen met de woorden uit het thema geschiedenis."
  },
  {
    "id": "zinnen-maken-gevoelens",
    "naam": "Zinnen maken: gevoelens",
    "icoon": "🧩",
    "uitleg": "Maak zinnen met de woorden uit het thema gevoelens."
  },
  {
    "id": "zinnen-maken-huisdieren",
    "naam": "Zinnen maken: huisdieren",
    "icoon": "🧩",
    "uitleg": "Maak zinnen met de woorden uit het thema huisdieren."
  },
  {
    "id": "zinnen-maken-insecten",
    "naam": "Zinnen maken: insecten",
    "icoon": "✍️",
    "uitleg": "Maak zinnen met de woorden uit het thema insecten."
  },
  {
    "id": "zinnen-maken-kleding",
    "naam": "Zinnen maken: kleding",
    "icoon": "📝",
    "uitleg": "Zet de woorden in de goede volgorde tot een zin over kleding."
  },
  {
    "id": "zinnen-maken-kunst",
    "naam": "Zinnen maken: kunst",
    "icoon": "🧩",
    "uitleg": "Maak zinnen met de woorden uit het thema kunst."
  },
  {
    "id": "zinnen-maken-landen",
    "naam": "Zinnen maken: landen",
    "icoon": "💬",
    "uitleg": "Maak zinnen met de woorden uit het thema landen."
  },
  {
    "id": "zinnen-maken-muziek",
    "naam": "Zinnen maken: muziek",
    "icoon": "🎵",
    "uitleg": "Maak zinnen met de woorden uit het thema muziek."
  },
  {
    "id": "zinnen-maken-muziekinstrumenten",
    "naam": "Zinnen maken: muziekinstrumenten",
    "icoon": "📝",
    "uitleg": "Maak zinnen met de woorden uit het thema muziekinstrumenten."
  },
  {
    "id": "zinnen-maken-planten",
    "naam": "Zinnen maken: planten",
    "icoon": "💬",
    "uitleg": "Maak zinnen met de woorden uit het thema planten."
  },
  {
    "id": "zinnen-maken-reizen",
    "naam": "Zinnen maken: reizen",
    "icoon": "🔤",
    "uitleg": "Maak zinnen met de woorden uit het thema reizen."
  },
  {
    "id": "zinnen-maken-reptielen",
    "naam": "Zinnen maken: reptielen",
    "icoon": "✍️",
    "uitleg": "Maak zinnen met de woorden uit het thema reptielen."
  },
  {
    "id": "zinnen-maken-schoolspullen",
    "naam": "Zinnen maken: schoolspullen",
    "icoon": "💬",
    "uitleg": "Maak zinnen met de woorden uit het thema schoolspullen."
  },
  {
    "id": "zinnen-maken-schoolvakken",
    "naam": "Zinnen maken: schoolvakken",
    "icoon": "💬",
    "uitleg": "Maak zinnen met de woorden uit het thema schoolvakken."
  },
  {
    "id": "zinnen-maken-sport",
    "naam": "Zinnen maken: sport",
    "icoon": "💬",
    "uitleg": "Maak zinnen met de woorden uit het thema sport."
  },
  {
    "id": "zinnen-maken-sprookjes",
    "naam": "Zinnen maken: sprookjes",
    "icoon": "🔤",
    "uitleg": "Maak zinnen met de woorden uit het thema sprookjes."
  },
  {
    "id": "zinnen-maken-techniek",
    "naam": "Zinnen maken: techniek",
    "icoon": "🔤",
    "uitleg": "Maak zinnen met de woorden uit het thema techniek."
  },
  {
    "id": "zinnen-maken-vervoer",
    "naam": "Zinnen maken: vervoer",
    "icoon": "✍️",
    "uitleg": "Maak zinnen met de woorden uit het thema vervoer."
  },
  {
    "id": "zinnen-maken-vissen",
    "naam": "Zinnen maken: vissen",
    "icoon": "📝",
    "uitleg": "Maak zinnen met de woorden uit het thema vissen."
  },
  {
    "id": "zinnen-maken-vogels",
    "naam": "Zinnen maken: vogels",
    "icoon": "📝",
    "uitleg": "Maak zinnen met de woorden uit het thema vogels."
  },
  {
    "id": "zinnen-maken-watersport",
    "naam": "Zinnen maken: watersport",
    "icoon": "✍️",
    "uitleg": "Maak zinnen met de woorden uit het thema watersport."
  },
  {
    "id": "zinnen-maken-wintersport",
    "naam": "Zinnen maken: wintersport",
    "icoon": "📝",
    "uitleg": "Maak zinnen met de woorden uit het thema wintersport."
  },
  {
    "id": "zinnen-maken-zeedieren",
    "naam": "Zinnen maken: zeedieren",
    "icoon": "✍️",
    "uitleg": "Maak zinnen met de woorden uit het thema zeedieren."
  },
  {
    "id": "zinnen-maken-de-boerderij",
    "naam": "Zinnen maken: de boerderij",
    "icoon": "🧩",
    "uitleg": "Maak zinnen met de woorden uit het thema de boerderij."
  },
  {
    "id": "zinnen-maken-de-herfst",
    "naam": "Zinnen maken: de herfst",
    "icoon": "📝",
    "uitleg": "Maak zinnen met de woorden uit het thema de herfst."
  },
  {
    "id": "zinnen-maken-de-keuken",
    "naam": "Zinnen maken: de keuken",
    "icoon": "💬",
    "uitleg": "Zet de woorden in de goede volgorde en maak de zin."
  },
  {
    "id": "zinnen-maken-de-lente",
    "naam": "Zinnen maken: de lente",
    "icoon": "🧩",
    "uitleg": "Maak zinnen met de woorden uit het thema de lente."
  },
  {
    "id": "zinnen-maken-de-ruimte",
    "naam": "Zinnen maken: de ruimte",
    "icoon": "💬",
    "uitleg": "Zet de woorden in de goede volgorde en maak de zin."
  },
  {
    "id": "zinnen-maken-de-winter",
    "naam": "Zinnen maken: de winter",
    "icoon": "📝",
    "uitleg": "Maak zinnen met de woorden uit het thema de winter."
  },
  {
    "id": "zinnen-maken-de-zomer",
    "naam": "Zinnen maken: de zomer",
    "icoon": "📝",
    "uitleg": "Maak zinnen met de woorden uit het thema de zomer."
  },
  {
    "id": "zinnen-maken-het-lichaam",
    "naam": "Zinnen maken: het lichaam",
    "icoon": "📖",
    "uitleg": "Maak zinnen met de woorden uit het thema het lichaam."
  },
  {
    "id": "zinnen-maken-wilde-dieren",
    "naam": "Zinnen maken: wilde dieren",
    "icoon": "📝",
    "uitleg": "Maak zinnen met de woorden uit het thema wilde dieren."
  },
  {
    "id": "zinnen-maken-eten-en-drinken",
    "naam": "Zinnen maken: eten en drinken",
    "icoon": "🍽️",
    "uitleg": "Maak zinnen met de woorden uit het thema eten en drinken."
  },
  {
    "id": "zinnen-maken-feest-en-taart",
    "naam": "Zinnen maken: feest en taart",
    "icoon": "💬",
    "uitleg": "Maak zinnen met de woorden uit het thema feest en taart."
  },
  {
    "id": "zinnen-maken-film-en-televisie",
    "naam": "Zinnen maken: film en televisie",
    "icoon": "🧩",
    "uitleg": "Maak zinnen met de woorden uit het thema film en televisie."
  },
  {
    "id": "zinnen-maken-huis-en-tuin",
    "naam": "Zinnen maken: huis en tuin",
    "icoon": "📝",
    "uitleg": "Maak zinnen met de woorden uit het thema huis en tuin."
  },
  {
    "id": "zinnen-maken-kleuren-en-vormen",
    "naam": "Zinnen maken: kleuren en vormen",
    "icoon": "📝",
    "uitleg": "Maak zinnen met de woorden uit het thema kleuren en vormen."
  },
  {
    "id": "zinnen-maken-provincies-en-steden",
    "naam": "Zinnen maken: provincies en steden",
    "icoon": "🧱",
    "uitleg": "Maak zinnen met de woorden uit het thema provincies en steden."
  },
  {
    "id": "zinnen-maken-weer-en-seizoenen",
    "naam": "Zinnen maken: weer en seizoenen",
    "icoon": "📝",
    "uitleg": "Maak zinnen met de woorden uit het thema weer en seizoenen."
  },
  {
    "id": "zinnen-maken-bij-ons-in-nederland",
    "naam": "Zinnen maken: bij ons in Nederland",
    "icoon": "🧱",
    "uitleg": "Maak zinnen met de woorden uit het thema bij ons in Nederland."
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
