// Galgje met onderwerpen -- kies een onderwerp en raad het woord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ONDERWERPEN = {
    "dieren": ["olifant", "giraffe", "pinguin", "dolfijn", "eekhoorn", "konijn", "schildpad", "flamingo", "krokodil", "zebra"],
    "eten": ["pannenkoek", "appeltaart", "zuurkool", "andijvie", "chocolade", "broodje", "hamburger", "spaghetti", "yoghurt", "watermeloen"],
    "landen": ["nederland", "duitsland", "frankrijk", "zwitserland", "portugal", "oostenrijk", "denemarken", "griekenland", "noorwegen", "australie"]
  };
  var LETTERS = "abcdefghijklmnopqrstuvwxyz".split("");
  var MAXFOUT = 8;
  var fase, onderwerp, woord, geraden, fout, klaar;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:620px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    fase = "keuze"; onderwerp = null; woord = null; geraden = {}; fout = 0; klaar = false;
    klad.textContent = "Kies een onderwerp om te beginnen.";
    teken();
  }

  function start(naam) {
    onderwerp = naam;
    var lijst = ONDERWERPEN[naam];
    woord = lijst[Math.floor(Math.random() * lijst.length)];
    geraden = {}; fout = 0; klaar = false; fase = "spel";
    klad.textContent = "Onderwerp: " + naam + ". Je mag " + MAXFOUT + " keer mis.";
    Speelhal.bezig(0);
    teken();
  }

  function raad(letter) {
    if (klaar || geraden[letter]) return;
    geraden[letter] = true;
    if (woord.indexOf(letter) < 0) fout++;
    if (woord.split("").every(function (l) { return geraden[l]; })) {
      klaar = true;
      klad.textContent = "Goed! Het woord was " + woord + ".";
      Speelhal.klaar({ score: (MAXFOUT - fout) * 10, gewonnen: true, detail: onderwerp + ": " + woord });
    } else if (fout >= MAXFOUT) {
      klaar = true;
      klad.textContent = "Helaas. Het woord was " + woord + ".";
      Speelhal.klaar({ score: 0, gewonnen: false, detail: "niet geraden" });
    }
    teken();
  }

  function teken() {
    scherm.innerHTML = "";
    if (fase === "keuze") {
      var rij = document.createElement("div");
      rij.style.cssText = "display:flex;gap:10px";
      Object.keys(ONDERWERPEN).forEach(function (naam) {
        var knop = document.createElement("button");
        knop.type = "button";
        knop.className = "knopje";
        knop.textContent = naam;
        knop.addEventListener("click", function () { start(naam); });
        rij.appendChild(knop);
      });
      scherm.appendChild(rij);
      return;
    }
    var potlood = document.createElement("div");
    potlood.style.cssText = "font-family:monospace;font-size:1.9rem;letter-spacing:.35rem";
    potlood.textContent = woord.split("").map(function (l) { return geraden[l] ? l : "_"; }).join(" ");
    scherm.appendChild(potlood);
    var fouten = document.createElement("div");
    fouten.style.cssText = "color:#c0272d;font-weight:600";
    fouten.textContent = "Fout: " + fout + " / " + MAXFOUT;
    scherm.appendChild(fouten);
    var bord = document.createElement("div");
    bord.style.cssText = "display:flex;flex-wrap:wrap;gap:5px;justify-content:center;max-width:600px";
    LETTERS.forEach(function (letter) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje klein";
      knop.style.cssText = "width:36px;padding:.3rem 0;text-transform:uppercase;font-weight:600;" +
        (geraden[letter] ? (woord.indexOf(letter) >= 0 ? "background:#dcf5e6;color:#0f9d58" : "background:#fde8e8;color:#c0272d") : "");
      knop.textContent = letter;
      knop.disabled = !!geraden[letter];
      knop.addEventListener("click", function () { raad(letter); });
      bord.appendChild(knop);
    });
    scherm.appendChild(bord);
  }

  document.addEventListener("keydown", function (e) {
    var letter = (e.key || "").toLowerCase();
    if (fase === "spel" && /^[a-z]$/.test(letter)) raad(letter);
  });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
