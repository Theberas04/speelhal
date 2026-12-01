// Galgje met Nederlandse woorden.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["appeltaart", "fietspad", "zonnebloem", "koffiepot", "watersport", "tuinhek", "molenaar",
    "pannenkoek", "sleutelbos", "wildpark", "boottocht", "kerstboom", "wandeling", "schilderij", "toverlantaarn",
    "dweil", "windmolen", "speeltuin", "boekenkast", "regenboog", "kiezelsteen", "fietssleutel", "zandkasteel",
    "avontuur", "muziekdoos", "vogelhuisje", "sneeuwpop", "luchthaven", "bloemenvaas", "schaakbord"];
  var LETTERS = "abcdefghijklmnopqrstuvwxyz".split("");
  var woord, geraden, fout, klaar;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:640px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    woord = WOORDEN[Math.floor(Math.random() * WOORDEN.length)];
    geraden = {}; fout = 0; klaar = false;
    klad.textContent = "Raad het woord van " + woord.length + " letters. Je mag 10 keer mis.";
    Speelhal.bezig(0);
    teken();
  }

  function raad(letter) {
    if (klaar || geraden[letter]) return;
    if (woord.indexOf(letter) >= 0) geraden[letter] = true;
    else { fout++; geraden[letter] = true; }
    if (woord.split("").every(function (l) { return geraden[l]; })) {
      klaar = true;
      klad.textContent = "Goed! Het woord was " + woord + ".";
      Speelhal.klaar({ score: (10 - fout) * 10, gewonnen: true, detail: fout + " fout" });
    } else if (fout >= 10) {
      klaar = true;
      klad.textContent = "Helaas. Het woord was " + woord + ".";
      Speelhal.klaar({ score: 0, gewonnen: false, detail: "niet geraden" });
    }
    teken();
  }

  function teken() {
    scherm.innerHTML = "";
    var potlood = document.createElement("div");
    potlood.style.cssText = "font-family:monospace;font-size:1.9rem;letter-spacing:.35rem";
    potlood.textContent = woord.split("").map(function (l) { return geraden[l] ? l : "_"; }).join(" ");
    scherm.appendChild(potlood);
    var fouten = document.createElement("div");
    fouten.style.cssText = "color:#c0272d;font-weight:600";
    fouten.textContent = "Fout: " + fout + " / 10";
    scherm.appendChild(fouten);
    var bord = document.createElement("div");
    bord.style.cssText = "display:flex;flex-wrap:wrap;gap:5px;justify-content:center";
    LETTERS.forEach(function (letter) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje klein";
      knop.style.cssText = "width:38px;padding:.3rem 0;text-transform:uppercase;font-weight:600;" +
        (geraden[letter] ? (woord.indexOf(letter) >= 0 ? "background:#dcf5e6;color:#0f9d58" : "background:#fde8e8;color:#c0272d") : "");
      knop.textContent = letter;
      knop.disabled = !!geraden[letter];
      knop.addEventListener("click", function () { raad(letter); });
      bord.appendChild(knop);
    });
    scherm.appendChild(bord);
  }

  document.addEventListener("keydown", function (e) {
    var letter = e.key.toLowerCase();
    if (/^[a-z]$/.test(letter)) raad(letter);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
