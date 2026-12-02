// Schaakpuzzel -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "schaakpuzzel-van-de-dag",
    "naam": "Schaakpuzzel van de dag",
    "icoon": "📅",
    "uitleg": "Elke dag een andere matpuzzel. Los hem op met de echte schaakregels."
  },
  {
    "id": "schaakpuzzel-dame-eindspel",
    "naam": "Schaakpuzzel: dame-eindspel",
    "icoon": "♕",
    "uitleg": "Mat in het eindspel met de dame, in twee zetten."
  },
  {
    "id": "schaakpuzzel-de-ontdekking",
    "naam": "Schaakpuzzel: de ontdekking",
    "icoon": "♝",
    "uitleg": "Beweeg het stuk tussen de toren en de zwarte dame weg voor een ontdekte aanval."
  },
  {
    "id": "schaakpuzzel-de-penning",
    "naam": "Schaakpuzzel: de penning",
    "icoon": "♗",
    "uitleg": "Zet de dame vast tegen de koning en sla toe."
  },
  {
    "id": "schaakpuzzel-de-vork",
    "naam": "Schaakpuzzel: de vork",
    "icoon": "♘",
    "uitleg": "Val koning en toren tegelijk aan met een paardvork."
  },
  {
    "id": "schaakpuzzel-het-offer",
    "naam": "Schaakpuzzel: het offer",
    "icoon": "♕",
    "uitleg": "Geef de dame weg en zet vervolgens met het paard de smothered mat."
  },
  {
    "id": "schaakpuzzel-loperparen",
    "naam": "Schaakpuzzel: loperparen",
    "icoon": "♗",
    "uitleg": "Het loperpaar zet de koning in de hoek mat in drie zetten."
  },
  {
    "id": "schaakpuzzel-mat-in-1",
    "naam": "Schaakpuzzel: mat in 1",
    "icoon": "♜",
    "uitleg": "De toren slaat toe op de achterste rij."
  },
  {
    "id": "schaakpuzzel-mat-in-3",
    "naam": "Schaakpuzzel: mat in 3",
    "icoon": "♜",
    "uitleg": "Drie zetten vooruit denken: dwing de mat af in drie zetten."
  },
  {
    "id": "schaakpuzzel-pionpromotie",
    "naam": "Schaakpuzzel: pionpromotie",
    "icoon": "♙",
    "uitleg": "De pion promoveert en geeft meteen mat. Kies het juiste stuk."
  },
  {
    "id": "schaakpuzzel-torenmat",
    "naam": "Schaakpuzzel: torenmat",
    "icoon": "♖",
    "uitleg": "Mat met toren en koning in twee zetten."
  },
  {
    "id": "schaakpuzzel-verdedigen",
    "naam": "Schaakpuzzel: verdedigen",
    "icoon": "🛡️",
    "uitleg": "Vind de enige redding: blokkeer de dreigende mat."
  },
  {
    "id": "schaakpuzzels",
    "naam": "Schaakpuzzels",
    "icoon": "🧩",
    "uitleg": "Drie matpuzzels achter elkaar: mat in 1, 2 en 3."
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
