// Tafels oefenen -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "rekenen-alle-tafels-door-elkaar",
    "naam": "Rekenen: alle tafels door elkaar",
    "icoon": "🔢",
    "uitleg": "Rekenspel met alle tafels door elkaar: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-tafels-van-1-tot-5",
    "naam": "Rekenen: tafels van 1 tot 5",
    "icoon": "✖️",
    "uitleg": "Rekenspel met tafels van 1 tot 5: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "rekenen-tafels-van-6-tot-10",
    "naam": "Rekenen: tafels van 6 tot 10",
    "icoon": "🔢",
    "uitleg": "Rekenspel met tafels van 6 tot 10: zoveel mogelijk sommen goed in de tijd."
  },
  {
    "id": "sommenrace-alle-tafels-door-elkaar",
    "naam": "Sommenrace: alle tafels door elkaar",
    "icoon": "🔢",
    "uitleg": "Race tegen de klok met sommen over alle tafels door elkaar."
  },
  {
    "id": "sommenrace-tafels-van-1-tot-5",
    "naam": "Sommenrace: tafels van 1 tot 5",
    "icoon": "🔢",
    "uitleg": "Race tegen de klok met sommen over tafels van 1 tot 5."
  },
  {
    "id": "sommenrace-tafels-van-6-tot-10",
    "naam": "Sommenrace: tafels van 6 tot 10",
    "icoon": "🔢",
    "uitleg": "Race tegen de klok met sommen over tafels van 6 tot 10."
  },
  {
    "id": "tafelrace",
    "naam": "Tafelrace",
    "icoon": "⚡",
    "uitleg": "Los de tafelsommen zo snel mogelijk op."
  },
  {
    "id": "tafels-door-elkaar",
    "naam": "Tafels door elkaar",
    "icoon": "✖️",
    "uitleg": "Alles door elkaar, onder tijdsdruk."
  },
  {
    "id": "tafels-van-1-tot-10",
    "naam": "Tafels van 1 tot 10",
    "icoon": "✖",
    "uitleg": "De basis."
  },
  {
    "id": "tafels-van-11-tot-20",
    "naam": "Tafels van 11 tot 20",
    "icoon": "✖",
    "uitleg": "Voor wie de basis kent."
  },
  {
    "id": "tafels-van-twee-kanten",
    "naam": "Tafels van twee kanten",
    "icoon": "➗",
    "uitleg": "Ook 56 gedeeld door 7."
  },
  {
    "id": "tafeltennis",
    "naam": "Tafeltennis",
    "icoon": "🏓",
    "uitleg": "Snel en klein."
  },
  {
    "id": "tafeltennisrally",
    "naam": "Tafeltennisrally",
    "icoon": "🎾",
    "uitleg": "Sla de bal terug, steeds sneller."
  },
  {
    "id": "tafelvoetbal",
    "naam": "Tafelvoetbal",
    "icoon": "⚽",
    "uitleg": "Draaien en schieten."
  },
  {
    "id": "tafelvoetbal-bord",
    "naam": "Tafelvoetbal-bord",
    "icoon": "⚽",
    "uitleg": "Speel tafelvoetbal op een klein bord."
  },
  {
    "id": "tafel-van-1",
    "naam": "Tafel van 1",
    "icoon": "✖️",
    "uitleg": "Tien sommen uit de tafel van 1."
  },
  {
    "id": "tafel-van-10",
    "naam": "Tafel van 10",
    "icoon": "✖️",
    "uitleg": "Tien sommen uit de tafel van 10."
  },
  {
    "id": "tafel-van-11",
    "naam": "Tafel van 11",
    "icoon": "✖️",
    "uitleg": "Tien sommen uit de tafel van 11."
  },
  {
    "id": "tafel-van-12",
    "naam": "Tafel van 12",
    "icoon": "✖️",
    "uitleg": "Tien sommen uit de tafel van 12."
  },
  {
    "id": "tafel-van-2",
    "naam": "Tafel van 2",
    "icoon": "✖️",
    "uitleg": "Tien sommen uit de tafel van 2."
  },
  {
    "id": "tafel-van-3",
    "naam": "Tafel van 3",
    "icoon": "✖️",
    "uitleg": "Tien sommen uit de tafel van 3."
  },
  {
    "id": "tafel-van-4",
    "naam": "Tafel van 4",
    "icoon": "✖️",
    "uitleg": "Tien sommen uit de tafel van 4."
  },
  {
    "id": "tafel-van-5",
    "naam": "Tafel van 5",
    "icoon": "✖️",
    "uitleg": "Tien sommen uit de tafel van 5."
  },
  {
    "id": "tafel-van-6",
    "naam": "Tafel van 6",
    "icoon": "✖️",
    "uitleg": "Tien sommen uit de tafel van 6."
  },
  {
    "id": "tafel-van-7",
    "naam": "Tafel van 7",
    "icoon": "✖️",
    "uitleg": "Tien sommen uit de tafel van 7."
  },
  {
    "id": "tafel-van-8",
    "naam": "Tafel van 8",
    "icoon": "✖️",
    "uitleg": "Tien sommen uit de tafel van 8."
  },
  {
    "id": "tafel-van-9",
    "naam": "Tafel van 9",
    "icoon": "✖️",
    "uitleg": "Tien sommen uit de tafel van 9."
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
