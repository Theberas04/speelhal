// Patience -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "accordion-patience",
    "naam": "Accordeon",
    "icoon": "🪗",
    "uitleg": "Schuif een kaart één of drie stapels naar links als de soort of de waarde klopt; alles op één stapel."
  },
  {
    "id": "torens-patience",
    "naam": "Belegerde burcht",
    "icoon": "🏰",
    "uitleg": "De vier azen in het midden; acht rijen van zes kaarten bouwen eromheen af."
  },
  {
    "id": "bristol-patience",
    "naam": "Bristol",
    "icoon": "🚢",
    "uitleg": "Acht waaiers van drie plus drie reserve-stapels; de kolommen bouwen aflopend op in elke soort."
  },
  {
    "id": "patience-bristol",
    "naam": "Bristol (streng)",
    "icoon": "🚢",
    "uitleg": "Bristol waarbij een lege waaier leeg blijft."
  },
  {
    "id": "canfield-patience",
    "naam": "Canfield",
    "icoon": "🎩",
    "uitleg": "Dertien kaarten in de hulpstapel; de eerste funderingskaart bepaalt de basisrang en de reeks loopt rond."
  },
  {
    "id": "patience-canfield-met-hulpstapel",
    "naam": "Canfield met hulpstapel",
    "icoon": "🎩",
    "uitleg": "Canfield waarbij je één kaart per keer draait, met de dertien-kaart hulpstapel."
  },
  {
    "id": "patience-beecher",
    "naam": "Easthaven",
    "icoon": "🏡",
    "uitleg": "Zeven kolommen van drie; zit je vast, dan deel je een nieuwe rij van zeven kaarten."
  },
  {
    "id": "patience-fortuin",
    "naam": "Fortuin",
    "icoon": "🍀",
    "uitleg": "De vier azen liggen klaar; twaalf kolommen bouwen op in dezelfde soort."
  },
  {
    "id": "patience-klondike-groot",
    "naam": "Freecell",
    "icoon": "📂",
    "uitleg": "Vier vrije vakjes en acht open kolommen; bouw op kleur en krijg alle kaarten naar de vier fundamenten."
  },
  {
    "id": "patience-oplopend",
    "naam": "Golf",
    "icoon": "⛳",
    "uitleg": "Bouw op of af met één op de aflegstapel; alle kolommen leeg is gewonnen."
  },
  {
    "id": "patience-king-albert",
    "naam": "King Albert met reeksen",
    "icoon": "👑",
    "uitleg": "King Albert waarbij je reeksen mag verplaatsen als je genoeg lege kolommen hebt."
  },
  {
    "id": "monte-carlo-patience",
    "naam": "Monte Carlo",
    "icoon": "🎲",
    "uitleg": "Klik paren van dezelfde waarde weg die naast elkaar liggen; het bord schuift samen."
  },
  {
    "id": "patience-napoleon",
    "naam": "Napoleon",
    "icoon": "🎖",
    "uitleg": "De eerste funderingskaart bepaalt de basisrang; de kolommen bouwen op of af in dezelfde soort."
  },
  {
    "id": "patience-van-de-dag",
    "naam": "Patience van de dag",
    "icoon": "📅",
    "uitleg": "Elke dag hetzelfde Klondike-spel: één kaart per keer."
  },
  {
    "id": "patience-aces-up",
    "naam": "Patience: azen omhoog",
    "icoon": "🂡",
    "uitleg": "Gooi een bovenste kaart weg als een hogere kaart van dezelfde soort op een andere stapel ligt; de azen blijven over."
  },
  {
    "id": "patience-piramide-met-twee-kaarten",
    "naam": "Piramide",
    "icoon": "🔺",
    "uitleg": "Haal kaarten weg die samen dertien zijn; een heer mag alleen weg."
  },
  {
    "id": "patience-russisch",
    "naam": "Russisch patience",
    "icoon": "❄",
    "uitleg": "Zoals Yukon, maar de kolommen bouwen op in dezelfde soort."
  },
  {
    "id": "patience-duizendpoot",
    "naam": "Schorpioen",
    "icoon": "🦂",
    "uitleg": "Zeven kolommen van zeven; bouw op in dezelfde soort en maak vier complete reeksen."
  },
  {
    "id": "patience-solitaire",
    "naam": "Solitaire (één pas)",
    "icoon": "🃏",
    "uitleg": "Klondike die je maar één keer door de stapel laat gaan: geen hergebruik."
  },
  {
    "id": "patience-spinnenweb",
    "naam": "Spider",
    "icoon": "🕷",
    "uitleg": "Twee dekken, tien kolommen; maak acht reeksen van heer tot aas in één soort."
  },
  {
    "id": "patience-oorlogspatience",
    "naam": "Veertig rovers",
    "icoon": "🏴",
    "uitleg": "Twee dekken, tien kolommen van vier en acht fundamenten; bouw op in dezelfde soort."
  },
  {
    "id": "beecher-patience",
    "naam": "Westcliff",
    "icoon": "🌉",
    "uitleg": "Tien korte kolommen van drie; bouw afwisselend op kleur en verplaats reeksen als geheel."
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
