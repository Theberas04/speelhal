// Galgje: provincies en steden. Raad het woord letter voor letter.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["amsterdam", "rotterdam", "utrecht", "leiden", "delft", "haarlem", "alkmaar", "groningen", "friesland", "drenthe", "overijssel", "gelderland", "flevoland", "zeeland", "maastricht", "arnhem", "nijmegen", "eindhoven", "tilburg", "breda"];
  var HINTS = {"amsterdam": "hoofdstad met beroemde grachten", "rotterdam": "grote havenstad", "utrecht": "stad met de Domtoren", "leiden": "oude universiteitsstad", "delft": "bekend van blauw aardewerk", "groningen": "stad in het hoge noorden", "friesland": "provincie met elf steden", "zeeland": "provincie met veel water", "limburg": "zuidelijke provincie met heuvels", "maastricht": "oude stad aan de Maas"};
  var MET_HINTS = false;
  var LETTERS = "abcdefghijklmnopqrstuvwxyz".split("");
  var MAXFOUT = 8;
  var woord, hint, geraden, fout, klaar;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:620px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p"); klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    woord = WOORDEN[Math.floor(Math.random() * WOORDEN.length)];
    hint = HINTS[woord] || "";
    geraden = {}; fout = 0; klaar = false;
    klad.textContent = "Raad het woord. Je mag " + MAXFOUT + " keer mis.";
    Speelhal.bezig(0); teken();
  }
  function raad(letter) {
    if (klaar || geraden[letter]) return;
    geraden[letter] = true;
    if (woord.indexOf(letter) < 0) {
      fout++;
      if (MET_HINTS && hint) klad.textContent = "Mis! Hint: " + hint;
    }
    if (woord.split("").every(function (l) { return geraden[l] || l === " "; })) {
      klaar = true;
      klad.textContent = "Goed! Het woord was " + woord + ".";
      Speelhal.klaar({ score: (MAXFOUT - fout) * 10, zetten: fout, gewonnen: true, detail: woord });
    } else if (fout >= MAXFOUT) {
      klaar = true;
      klad.textContent = "Helaas. Het woord was " + woord + ".";
      Speelhal.klaar({ score: 0, zetten: fout, gewonnen: false, detail: "niet geraden" });
    }
    teken();
  }
  function teken() {
    scherm.innerHTML = "";
    var potlood = document.createElement("div");
    potlood.style.cssText = "font-family:monospace;font-size:1.9rem;letter-spacing:.35rem";
    potlood.textContent = woord.split("").map(function (l) { return l === " " ? "  " : (geraden[l] ? l : "_"); }).join(" ");
    scherm.appendChild(potlood);
    var fouten = document.createElement("div");
    fouten.style.cssText = "color:#c0272d;font-weight:600";
    fouten.textContent = "Fout: " + fout + " / " + MAXFOUT;
    scherm.appendChild(fouten);
    var bord = document.createElement("div");
    bord.style.cssText = "display:flex;flex-wrap:wrap;gap:5px;justify-content:center;max-width:600px";
    LETTERS.forEach(function (letter) {
      var knop = document.createElement("button");
      knop.type = "button"; knop.className = "knopje klein";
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
    if (!klaar && /^[a-z]$/.test(letter)) raad(letter);
  });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
