// Doolhof -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "doolhof-basis",
    "naam": "Doolhof",
    "icoon": "🧭",
    "uitleg": "De weg naar de uitgang vinden."
  },
  {
    "id": "doolhof-in-beweging",
    "naam": "Doolhof in beweging",
    "icoon": "🧭",
    "uitleg": "Een muren-doolhof waarvan de muren schuiven."
  },
  {
    "id": "doolhof-in-het-donker",
    "naam": "Doolhof in het donker",
    "icoon": "🔦",
    "uitleg": "Je ziet alleen wat dichtbij is."
  },
  {
    "id": "doolhof-in-je-hoofd",
    "naam": "Doolhof in je hoofd",
    "icoon": "🧭",
    "uitleg": "Teken de route uit je geheugen na."
  },
  {
    "id": "doolhof-met-gaten",
    "naam": "Doolhof met gaten",
    "icoon": "🕳️",
    "uitleg": "Vind de weg zonder in het gat te vallen."
  },
  {
    "id": "doolhof-met-sleutel",
    "naam": "Doolhof met sleutel",
    "icoon": "🗝️",
    "uitleg": "Zoek de sleutel en open de deur."
  },
  {
    "id": "doolhof-met-sleutels",
    "naam": "Doolhof met sleutels",
    "icoon": "🗝",
    "uitleg": "Eerst sleutels, dan de uitgang."
  },
  {
    "id": "doolhof-met-sleutels-en-deuren",
    "naam": "Doolhof met sleutels en deuren",
    "icoon": "🗝️",
    "uitleg": "Eerst zoeken, dan pas verder."
  },
  {
    "id": "doolhof-met-sleutels-bos",
    "naam": "Doolhof met sleutels: bos",
    "icoon": "🌲",
    "uitleg": "Vind de uitweg uit een doolhof in het thema bos."
  },
  {
    "id": "doolhof-met-sleutels-de-ruimte",
    "naam": "Doolhof met sleutels: de ruimte",
    "icoon": "🚀",
    "uitleg": "Een doolhof in het thema de ruimte waarin je eerst alle sleutels moet vinden en dan de uitgang."
  },
  {
    "id": "doolhof-met-sleutels-dierenpark",
    "naam": "Doolhof met sleutels: dierenpark",
    "icoon": "🧭",
    "uitleg": "Een doolhof in het thema dierenpark waarin je eerst de sleutel moet vinden."
  },
  {
    "id": "doolhof-met-sleutels-doolhof-met-deuren",
    "naam": "Doolhof met sleutels: doolhof met deuren",
    "icoon": "🧭",
    "uitleg": "Een doolhof in het thema doolhof met deuren waarin je eerst de sleutel moet vinden."
  },
  {
    "id": "doolhof-met-sleutels-grot",
    "naam": "Doolhof met sleutels: grot",
    "icoon": "🕳️",
    "uitleg": "Vind de uitweg uit een doolhof in het thema grot."
  },
  {
    "id": "doolhof-met-sleutels-kasteel",
    "naam": "Doolhof met sleutels: kasteel",
    "icoon": "🏰",
    "uitleg": "Een doolhof in het thema kasteel waarin je eerst alle sleutels moet vinden en dan de uitgang."
  },
  {
    "id": "doolhof-met-sleutels-mijn",
    "naam": "Doolhof met sleutels: mijn",
    "icoon": "🧭",
    "uitleg": "Een doolhof in het thema mijn waarin je eerst de sleutel moet vinden."
  },
  {
    "id": "doolhof-met-sleutels-nacht",
    "naam": "Doolhof met sleutels: nacht",
    "icoon": "🧭",
    "uitleg": "Een doolhof in het thema nacht waarin je eerst de sleutel moet vinden."
  },
  {
    "id": "doolhof-met-sleutels-onder-water",
    "naam": "Doolhof met sleutels: onder water",
    "icoon": "🌊",
    "uitleg": "Een doolhof in het thema onder water waarin je eerst alle sleutels moet vinden en dan de uitgang."
  },
  {
    "id": "doolhof-met-sleutels-school",
    "naam": "Doolhof met sleutels: school",
    "icoon": "🏫",
    "uitleg": "Een doolhof in het thema school waarin je eerst de sleutel moet vinden."
  },
  {
    "id": "doolhof-met-sleutels-sneeuw",
    "naam": "Doolhof met sleutels: sneeuw",
    "icoon": "❄️",
    "uitleg": "Een doolhof in het thema sneeuw waarin je eerst de sleutel moet vinden."
  },
  {
    "id": "doolhof-met-sleutels-spookhuis",
    "naam": "Doolhof met sleutels: spookhuis",
    "icoon": "👻",
    "uitleg": "Een doolhof in het thema spookhuis waarin je eerst de sleutel moet vinden."
  },
  {
    "id": "doolhof-met-sleutels-stad",
    "naam": "Doolhof met sleutels: stad",
    "icoon": "🏙️",
    "uitleg": "Een doolhof in het thema stad waarin je eerst alle sleutels moet vinden en dan de uitgang."
  },
  {
    "id": "doolhof-met-sleutels-tuin",
    "naam": "Doolhof met sleutels: tuin",
    "icoon": "🌷",
    "uitleg": "Een doolhof in het thema tuin waarin je eerst de sleutel moet vinden."
  },
  {
    "id": "doolhof-met-sleutels-woestijn",
    "naam": "Doolhof met sleutels: woestijn",
    "icoon": "🏜️",
    "uitleg": "Een doolhof in het thema woestijn waarin je eerst de sleutel moet vinden."
  },
  {
    "id": "doolhof-met-sleutels-wolken",
    "naam": "Doolhof met sleutels: wolken",
    "icoon": "🧭",
    "uitleg": "Een doolhof in het thema wolken waarin je eerst de sleutel moet vinden."
  },
  {
    "id": "doolhof-met-twee-lagen",
    "naam": "Doolhof met twee lagen",
    "icoon": "🌀",
    "uitleg": "De ene laag beïnvloedt de andere."
  },
  {
    "id": "doolhof-van-de-dag",
    "naam": "Doolhof van de dag",
    "icoon": "📅",
    "uitleg": "Elke dag een nieuw doolhof."
  },
  {
    "id": "doolhof-voor-de-tijd",
    "naam": "Doolhof voor de tijd",
    "icoon": "🌀",
    "uitleg": "Vind de uitgang van het doolhof voor de tijd om is."
  },
  {
    "id": "doolhof-bos",
    "naam": "Doolhof: bos",
    "icoon": "🌲",
    "uitleg": "Vind de uitweg uit een doolhof in het thema bos."
  },
  {
    "id": "doolhof-de-ruimte",
    "naam": "Doolhof: de ruimte",
    "icoon": "🚀",
    "uitleg": "Vind de uitweg uit een doolhof in het thema de ruimte."
  },
  {
    "id": "doolhof-dierenpark",
    "naam": "Doolhof: dierenpark",
    "icoon": "🦒",
    "uitleg": "Vind de uitweg uit een doolhof in het thema dierenpark."
  },
  {
    "id": "doolhof-doolhof-met-deuren",
    "naam": "Doolhof: doolhof met deuren",
    "icoon": "🧭",
    "uitleg": "Vind de uitweg uit een doolhof in het thema doolhof met deuren."
  },
  {
    "id": "doolhof-grot",
    "naam": "Doolhof: grot",
    "icoon": "🕳️",
    "uitleg": "Vind de uitweg uit een doolhof in het thema grot."
  },
  {
    "id": "doolhof-kasteel",
    "naam": "Doolhof: kasteel",
    "icoon": "🏰",
    "uitleg": "Vind de uitweg uit een doolhof in het thema kasteel."
  },
  {
    "id": "doolhof-mijn",
    "naam": "Doolhof: mijn",
    "icoon": "🧭",
    "uitleg": "Vind de uitweg uit een doolhof in het thema mijn."
  },
  {
    "id": "doolhof-nacht",
    "naam": "Doolhof: nacht",
    "icoon": "🧭",
    "uitleg": "Vind de uitweg uit een doolhof in het thema nacht."
  },
  {
    "id": "doolhof-onder-water",
    "naam": "Doolhof: onder water",
    "icoon": "🌊",
    "uitleg": "Vind de uitweg uit een doolhof in het thema onder water."
  },
  {
    "id": "doolhof-school",
    "naam": "Doolhof: school",
    "icoon": "🏫",
    "uitleg": "Vind de uitweg uit een doolhof in het thema school."
  },
  {
    "id": "doolhof-sneeuw",
    "naam": "Doolhof: sneeuw",
    "icoon": "❄️",
    "uitleg": "Vind de uitweg uit een doolhof in het thema sneeuw."
  },
  {
    "id": "doolhof-spookhuis",
    "naam": "Doolhof: spookhuis",
    "icoon": "👻",
    "uitleg": "Vind de uitweg uit een doolhof in het thema spookhuis."
  },
  {
    "id": "doolhof-stad",
    "naam": "Doolhof: stad",
    "icoon": "🏙️",
    "uitleg": "Vind de uitweg uit een doolhof in het thema stad."
  },
  {
    "id": "doolhof-tuin",
    "naam": "Doolhof: tuin",
    "icoon": "🌷",
    "uitleg": "Vind de uitweg uit een doolhof in het thema tuin."
  },
  {
    "id": "doolhof-woestijn",
    "naam": "Doolhof: woestijn",
    "icoon": "🏜️",
    "uitleg": "Vind de uitweg uit een doolhof in het thema woestijn."
  },
  {
    "id": "doolhof-wolken",
    "naam": "Doolhof: wolken",
    "icoon": "🧭",
    "uitleg": "Vind de uitweg uit een doolhof in het thema wolken."
  },
  {
    "id": "doolhofrace",
    "naam": "Doolhofrace",
    "icoon": "🧱",
    "uitleg": "Vind de uitgang het snelst."
  },
  {
    "id": "laserdoolhof",
    "naam": "Laserdoolhof",
    "icoon": "🔦",
    "uitleg": "Leg spiegels zodat de laser het doel raakt."
  },
  {
    "id": "rekendoolhof",
    "naam": "Rekendoolhof",
    "icoon": "🌀",
    "uitleg": "Loop het doolhof af met de juiste sommen."
  },
  {
    "id": "schaduwdoolhof",
    "naam": "Schaduwdoolhof",
    "icoon": "🕯️",
    "uitleg": "Volg de weg in het donker."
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
