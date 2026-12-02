// Sommentoets -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "sommentoets-alle-bewerkingen",
    "naam": "Sommentoets alle bewerkingen",
    "icoon": "📋",
    "uitleg": "Tien sommen over alle bewerkingen -- hoe hoog scoor jij?"
  },
  {
    "id": "sommentoets-breuken",
    "naam": "Sommentoets breuken",
    "icoon": "➗",
    "uitleg": "Tien sommen over breuken -- hoe hoog scoor jij?"
  },
  {
    "id": "sommentoets-cijferen",
    "naam": "Sommentoets cijferen",
    "icoon": "📋",
    "uitleg": "Tien sommen over cijferen -- hoe hoog scoor jij?"
  },
  {
    "id": "sommentoets-deel",
    "naam": "Sommentoets deel",
    "icoon": "➗",
    "uitleg": "Tien sommen over deel -- hoe hoog scoor jij?"
  },
  {
    "id": "sommentoets-geld",
    "naam": "Sommentoets geld",
    "icoon": "📋",
    "uitleg": "Tien sommen over geld -- hoe hoog scoor jij?"
  },
  {
    "id": "sommentoets-gemiddelden",
    "naam": "Sommentoets gemiddelden",
    "icoon": "📋",
    "uitleg": "Tien sommen over gemiddelden -- hoe hoog scoor jij?"
  },
  {
    "id": "sommentoets-gewicht",
    "naam": "Sommentoets gewicht",
    "icoon": "📝",
    "uitleg": "Tien sommen over gewicht -- hoe hoog scoor jij?"
  },
  {
    "id": "sommentoets-grote-getallen",
    "naam": "Sommentoets grote getallen",
    "icoon": "📋",
    "uitleg": "Tien sommen over grote getallen -- hoe hoog scoor jij?"
  },
  {
    "id": "sommentoets-keer",
    "naam": "Sommentoets keer",
    "icoon": "📝",
    "uitleg": "Tien sommen over keer -- hoe hoog scoor jij?"
  },
  {
    "id": "sommentoets-keer-en-deel",
    "naam": "Sommentoets keer en deel",
    "icoon": "✖️",
    "uitleg": "Tien sommen over keer en deel -- hoe hoog scoor jij?"
  },
  {
    "id": "sommentoets-kommagetallen",
    "naam": "Sommentoets kommagetallen",
    "icoon": "📋",
    "uitleg": "Tien sommen over kommagetallen -- hoe hoog scoor jij?"
  },
  {
    "id": "sommentoets-lengte",
    "naam": "Sommentoets lengte",
    "icoon": "📝",
    "uitleg": "Tien sommen over lengte -- hoe hoog scoor jij?"
  },
  {
    "id": "sommentoets-liters",
    "naam": "Sommentoets liters",
    "icoon": "📝",
    "uitleg": "Tien sommen over liters -- hoe hoog scoor jij?"
  },
  {
    "id": "sommentoets-min",
    "naam": "Sommentoets min",
    "icoon": "➖",
    "uitleg": "Tien sommen over min -- hoe hoog scoor jij?"
  },
  {
    "id": "sommentoets-negatieve-getallen",
    "naam": "Sommentoets negatieve getallen",
    "icoon": "📋",
    "uitleg": "Tien sommen over negatieve getallen -- hoe hoog scoor jij?"
  },
  {
    "id": "sommentoets-omtrek",
    "naam": "Sommentoets omtrek",
    "icoon": "📝",
    "uitleg": "Tien sommen over omtrek — hoe hoog scoor jij?"
  },
  {
    "id": "sommentoets-oppervlakte",
    "naam": "Sommentoets oppervlakte",
    "icoon": "📝",
    "uitleg": "Tien sommen over oppervlakte — hoe hoog scoor jij?"
  },
  {
    "id": "sommentoets-plus",
    "naam": "Sommentoets plus",
    "icoon": "➕",
    "uitleg": "Tien sommen over plus -- hoe hoog scoor jij?"
  },
  {
    "id": "sommentoets-plus-en-min",
    "naam": "Sommentoets plus en min",
    "icoon": "➕",
    "uitleg": "Tien sommen over plus en min -- hoe hoog scoor jij?"
  },
  {
    "id": "sommentoets-procenten",
    "naam": "Sommentoets procenten",
    "icoon": "％",
    "uitleg": "Tien sommen over procenten -- hoe hoog scoor jij?"
  },
  {
    "id": "sommentoets-schaal",
    "naam": "Sommentoets schaal",
    "icoon": "📋",
    "uitleg": "Tien sommen over schaal -- hoe hoog scoor jij?"
  },
  {
    "id": "sommentoets-schatten",
    "naam": "Sommentoets schatten",
    "icoon": "📋",
    "uitleg": "Tien sommen over schatten -- hoe hoog scoor jij?"
  },
  {
    "id": "sommentoets-tijd",
    "naam": "Sommentoets tijd",
    "icoon": "📝",
    "uitleg": "Tien sommen over tijd -- hoe hoog scoor jij?"
  },
  {
    "id": "sommentoets-verhoudingen",
    "naam": "Sommentoets verhoudingen",
    "icoon": "📋",
    "uitleg": "Tien sommen over verhoudingen -- hoe hoog scoor jij?"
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
