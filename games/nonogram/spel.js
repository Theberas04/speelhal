// Nonogram -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {
  "use strict";

  var SPELEN = [
  {
    "id": "nonogram-10x10-een-appel",
    "naam": "Nonogram 10x10: een appel",
    "icoon": "🍎",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een appel verschijnen."
  },
  {
    "id": "nonogram-10x10-een-auto",
    "naam": "Nonogram 10x10: een auto",
    "icoon": "🚗",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een auto verschijnen."
  },
  {
    "id": "nonogram-10x10-een-bloem",
    "naam": "Nonogram 10x10: een bloem",
    "icoon": "🌼",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een bloem verschijnen."
  },
  {
    "id": "nonogram-10x10-een-boom",
    "naam": "Nonogram 10x10: een boom",
    "icoon": "🧩",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een boom verschijnen."
  },
  {
    "id": "nonogram-10x10-een-boot",
    "naam": "Nonogram 10x10: een boot",
    "icoon": "⛵",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een boot verschijnen."
  },
  {
    "id": "nonogram-10x10-een-cijfer",
    "naam": "Nonogram 10x10: een cijfer",
    "icoon": "🧩",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een cijfer verschijnen."
  },
  {
    "id": "nonogram-10x10-een-fiets",
    "naam": "Nonogram 10x10: een fiets",
    "icoon": "🧩",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een fiets verschijnen."
  },
  {
    "id": "nonogram-10x10-een-hart",
    "naam": "Nonogram 10x10: een hart",
    "icoon": "❤️",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een hart verschijnen."
  },
  {
    "id": "nonogram-10x10-een-hoed",
    "naam": "Nonogram 10x10: een hoed",
    "icoon": "🧩",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een hoed verschijnen."
  },
  {
    "id": "nonogram-10x10-een-huis",
    "naam": "Nonogram 10x10: een huis",
    "icoon": "🏠",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een huis verschijnen."
  },
  {
    "id": "nonogram-10x10-een-kat",
    "naam": "Nonogram 10x10: een kat",
    "icoon": "🐈",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een kat verschijnen."
  },
  {
    "id": "nonogram-10x10-een-kroon",
    "naam": "Nonogram 10x10: een kroon",
    "icoon": "🧩",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een kroon verschijnen."
  },
  {
    "id": "nonogram-10x10-een-lamp",
    "naam": "Nonogram 10x10: een lamp",
    "icoon": "💡",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een lamp verschijnen."
  },
  {
    "id": "nonogram-10x10-een-letter",
    "naam": "Nonogram 10x10: een letter",
    "icoon": "🧩",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een letter verschijnen."
  },
  {
    "id": "nonogram-10x10-een-raket",
    "naam": "Nonogram 10x10: een raket",
    "icoon": "🚀",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een raket verschijnen."
  },
  {
    "id": "nonogram-10x10-een-sleutel",
    "naam": "Nonogram 10x10: een sleutel",
    "icoon": "🧩",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een sleutel verschijnen."
  },
  {
    "id": "nonogram-10x10-een-ster",
    "naam": "Nonogram 10x10: een ster",
    "icoon": "⭐",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een ster verschijnen."
  },
  {
    "id": "nonogram-10x10-een-uil",
    "naam": "Nonogram 10x10: een uil",
    "icoon": "🧩",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een uil verschijnen."
  },
  {
    "id": "nonogram-10x10-een-vis",
    "naam": "Nonogram 10x10: een vis",
    "icoon": "🧩",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een vis verschijnen."
  },
  {
    "id": "nonogram-10x10-een-vogel",
    "naam": "Nonogram 10x10: een vogel",
    "icoon": "🐦",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een vogel verschijnen."
  },
  {
    "id": "nonogram-15x15-een-appel",
    "naam": "Nonogram 15x15: een appel",
    "icoon": "🍎",
    "uitleg": "Een groot nonogram waarin een appel tevoorschijn komt."
  },
  {
    "id": "nonogram-15x15-een-bloem",
    "naam": "Nonogram 15x15: een bloem",
    "icoon": "🌸",
    "uitleg": "Een groot nonogram waarin een bloem tevoorschijn komt."
  },
  {
    "id": "nonogram-15x15-een-boot",
    "naam": "Nonogram 15x15: een boot",
    "icoon": "🛥️",
    "uitleg": "Een groot nonogram waarin een boot tevoorschijn komt."
  },
  {
    "id": "nonogram-15x15-een-hart",
    "naam": "Nonogram 15x15: een hart",
    "icoon": "❤️",
    "uitleg": "Een groot nonogram waarin een hart tevoorschijn komt."
  },
  {
    "id": "nonogram-15x15-een-huis",
    "naam": "Nonogram 15x15: een huis",
    "icoon": "🏠",
    "uitleg": "Een groot nonogram waarin een huis tevoorschijn komt."
  },
  {
    "id": "nonogram-15x15-een-kat",
    "naam": "Nonogram 15x15: een kat",
    "icoon": "🐱",
    "uitleg": "Een groot nonogram waarin een kat tevoorschijn komt."
  },
  {
    "id": "nonogram-15x15-een-raket",
    "naam": "Nonogram 15x15: een raket",
    "icoon": "🚀",
    "uitleg": "Een groot nonogram waarin een raket tevoorschijn komt."
  },
  {
    "id": "nonogram-15x15-een-vogel",
    "naam": "Nonogram 15x15: een vogel",
    "icoon": "🐦",
    "uitleg": "Een groot nonogram waarin een vogel tevoorschijn komt."
  },
  {
    "id": "nonogram-20x20-een-appel",
    "naam": "Nonogram 20x20: een appel",
    "icoon": "🍎",
    "uitleg": "Een groot nonogram waarin een appel tevoorschijn komt."
  },
  {
    "id": "nonogram-20x20-een-bloem",
    "naam": "Nonogram 20x20: een bloem",
    "icoon": "🌸",
    "uitleg": "Een groot nonogram waarin een bloem tevoorschijn komt."
  },
  {
    "id": "nonogram-20x20-een-boot",
    "naam": "Nonogram 20x20: een boot",
    "icoon": "🛥️",
    "uitleg": "Een groot nonogram waarin een boot tevoorschijn komt."
  },
  {
    "id": "nonogram-20x20-een-hart",
    "naam": "Nonogram 20x20: een hart",
    "icoon": "❤️",
    "uitleg": "Een groot nonogram waarin een hart tevoorschijn komt."
  },
  {
    "id": "nonogram-20x20-een-huis",
    "naam": "Nonogram 20x20: een huis",
    "icoon": "🏠",
    "uitleg": "Een groot nonogram waarin een huis tevoorschijn komt."
  },
  {
    "id": "nonogram-20x20-een-kat",
    "naam": "Nonogram 20x20: een kat",
    "icoon": "🐱",
    "uitleg": "Een groot nonogram waarin een kat tevoorschijn komt."
  },
  {
    "id": "nonogram-20x20-een-raket",
    "naam": "Nonogram 20x20: een raket",
    "icoon": "🚀",
    "uitleg": "Een groot nonogram waarin een raket tevoorschijn komt."
  },
  {
    "id": "nonogram-20x20-een-vogel",
    "naam": "Nonogram 20x20: een vogel",
    "icoon": "🐦",
    "uitleg": "Een groot nonogram waarin een vogel tevoorschijn komt."
  },
  {
    "id": "nonogram-5x5-een-appel",
    "naam": "Nonogram 5x5: een appel",
    "icoon": "🍎",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een appel verschijnen."
  },
  {
    "id": "nonogram-5x5-een-auto",
    "naam": "Nonogram 5x5: een auto",
    "icoon": "🧩",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een auto verschijnen."
  },
  {
    "id": "nonogram-5x5-een-bloem",
    "naam": "Nonogram 5x5: een bloem",
    "icoon": "🌸",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een bloem verschijnen."
  },
  {
    "id": "nonogram-5x5-een-boom",
    "naam": "Nonogram 5x5: een boom",
    "icoon": "🧩",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een boom verschijnen."
  },
  {
    "id": "nonogram-5x5-een-boot",
    "naam": "Nonogram 5x5: een boot",
    "icoon": "⛵",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een boot verschijnen."
  },
  {
    "id": "nonogram-5x5-een-cijfer",
    "naam": "Nonogram 5x5: een cijfer",
    "icoon": "7️⃣",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een cijfer verschijnen."
  },
  {
    "id": "nonogram-5x5-een-fiets",
    "naam": "Nonogram 5x5: een fiets",
    "icoon": "🧩",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een fiets verschijnen."
  },
  {
    "id": "nonogram-5x5-een-hart",
    "naam": "Nonogram 5x5: een hart",
    "icoon": "❤️",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een hart verschijnen."
  },
  {
    "id": "nonogram-5x5-een-hoed",
    "naam": "Nonogram 5x5: een hoed",
    "icoon": "🧩",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een hoed verschijnen."
  },
  {
    "id": "nonogram-5x5-een-huis",
    "naam": "Nonogram 5x5: een huis",
    "icoon": "🏠",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een huis verschijnen."
  },
  {
    "id": "nonogram-5x5-een-kat",
    "naam": "Nonogram 5x5: een kat",
    "icoon": "🐱",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een kat verschijnen."
  },
  {
    "id": "nonogram-5x5-een-kroon",
    "naam": "Nonogram 5x5: een kroon",
    "icoon": "🧩",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een kroon verschijnen."
  },
  {
    "id": "nonogram-5x5-een-lamp",
    "naam": "Nonogram 5x5: een lamp",
    "icoon": "🧩",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een lamp verschijnen."
  },
  {
    "id": "nonogram-5x5-een-letter",
    "naam": "Nonogram 5x5: een letter",
    "icoon": "🔡",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een letter verschijnen."
  },
  {
    "id": "nonogram-5x5-een-raket",
    "naam": "Nonogram 5x5: een raket",
    "icoon": "🚀",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een raket verschijnen."
  },
  {
    "id": "nonogram-5x5-een-sleutel",
    "naam": "Nonogram 5x5: een sleutel",
    "icoon": "🔑",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een sleutel verschijnen."
  },
  {
    "id": "nonogram-5x5-een-ster",
    "naam": "Nonogram 5x5: een ster",
    "icoon": "🌟",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een ster verschijnen."
  },
  {
    "id": "nonogram-5x5-een-uil",
    "naam": "Nonogram 5x5: een uil",
    "icoon": "🧩",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een uil verschijnen."
  },
  {
    "id": "nonogram-5x5-een-vis",
    "naam": "Nonogram 5x5: een vis",
    "icoon": "🧩",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een vis verschijnen."
  },
  {
    "id": "nonogram-5x5-een-vogel",
    "naam": "Nonogram 5x5: een vogel",
    "icoon": "🐦",
    "uitleg": "Kleur de vakjes volgens de getallen en zie een vogel verschijnen."
  },
  {
    "id": "nonogram-in-kleur",
    "naam": "Nonogram in kleur",
    "icoon": "🎨",
    "uitleg": "Meer kleuren betekent meer regels tegelijk."
  },
  {
    "id": "nonogram-in-kleur-een-appel",
    "naam": "Nonogram in kleur: een appel",
    "icoon": "🟥",
    "uitleg": "Nonogram met gekleurde getallen, waarin een appel verschijnt."
  },
  {
    "id": "nonogram-in-kleur-een-bloem",
    "naam": "Nonogram in kleur: een bloem",
    "icoon": "🌼",
    "uitleg": "Nonogram met gekleurde getallen, waarin een bloem verschijnt."
  },
  {
    "id": "nonogram-in-kleur-een-boot",
    "naam": "Nonogram in kleur: een boot",
    "icoon": "⛵",
    "uitleg": "Nonogram met gekleurde getallen, waarin een boot verschijnt."
  },
  {
    "id": "nonogram-in-kleur-een-hart",
    "naam": "Nonogram in kleur: een hart",
    "icoon": "❤️",
    "uitleg": "Nonogram met gekleurde getallen, waarin een hart verschijnt."
  },
  {
    "id": "nonogram-in-kleur-een-huis",
    "naam": "Nonogram in kleur: een huis",
    "icoon": "🏠",
    "uitleg": "Nonogram met gekleurde getallen, waarin een huis verschijnt."
  },
  {
    "id": "nonogram-in-kleur-een-kat",
    "naam": "Nonogram in kleur: een kat",
    "icoon": "🐱",
    "uitleg": "Nonogram met gekleurde getallen, waarin een kat verschijnt."
  },
  {
    "id": "nonogram-in-kleur-een-letter",
    "naam": "Nonogram in kleur: een letter",
    "icoon": "🟥",
    "uitleg": "Nonogram met gekleurde getallen, waarin een letter verschijnt."
  },
  {
    "id": "nonogram-in-kleur-een-raket",
    "naam": "Nonogram in kleur: een raket",
    "icoon": "🚀",
    "uitleg": "Nonogram met gekleurde getallen, waarin een raket verschijnt."
  },
  {
    "id": "nonogram-in-kleur-een-sleutel",
    "naam": "Nonogram in kleur: een sleutel",
    "icoon": "🟥",
    "uitleg": "Nonogram met gekleurde getallen, waarin een sleutel verschijnt."
  },
  {
    "id": "nonogram-in-kleur-een-vogel",
    "naam": "Nonogram in kleur: een vogel",
    "icoon": "🐦",
    "uitleg": "Nonogram met gekleurde getallen, waarin een vogel verschijnt."
  },
  {
    "id": "nonogram-met-twee-kleuren",
    "naam": "Nonogram met twee kleuren",
    "icoon": "🟥",
    "uitleg": "Beperkt palet, extra regels."
  },
  {
    "id": "nonogram-van-de-dag",
    "naam": "Nonogram van de dag",
    "icoon": "🗓️",
    "uitleg": "Elke dag één nieuwe."
  },
  {
    "id": "nonogram-gebouwen",
    "naam": "Nonogram-gebouwen",
    "icoon": "🏢",
    "uitleg": "Van molen tot flatgebouw."
  },
  {
    "id": "nonogram-10x10",
    "naam": "Nonogram 10×10",
    "icoon": "⬛",
    "uitleg": "De maat die de meeste mensen het prettigst vinden."
  },
  {
    "id": "nonogram-12x12",
    "naam": "Nonogram 12×12",
    "icoon": "🟨",
    "uitleg": "Prettig tussendoortje."
  },
  {
    "id": "nonogram-15x15",
    "naam": "Nonogram 15×15",
    "icoon": "🧱",
    "uitleg": "Groter en lastiger."
  },
  {
    "id": "nonogram-20x20",
    "naam": "Nonogram 20×20",
    "icoon": "🟫",
    "uitleg": "Groot werk."
  },
  {
    "id": "nonogram-25x25",
    "naam": "Nonogram 25×25",
    "icoon": "🧱",
    "uitleg": "Groot werk voor een lange avond."
  },
  {
    "id": "nonogram-5x5",
    "naam": "Nonogram 5×5",
    "icoon": "🖼️",
    "uitleg": "Klein beginnen."
  },
  {
    "id": "nonogram-dieren",
    "naam": "Nonogram-dieren",
    "icoon": "🐶",
    "uitleg": "Alle plaatjes zijn dieren."
  },
  {
    "id": "nonogram-met-letters",
    "naam": "Nonogram met letters",
    "icoon": "🔤",
    "uitleg": "De oplossing spelt een woord."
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
