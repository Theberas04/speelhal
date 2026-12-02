// Galgje: muziek. Raad het woord letter voor letter.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["gitaar", "piano", "viool", "drumstel", "fluit", "trompet", "harp", "cello", "klarinet", "tuba",
    "saxofoon", "accordeon", "dirigent", "orkest", "koor", "lied", "tamboerijn"];
  var LETTERS = "abcdefghijklmnopqrstuvwxyz".split("");
  var MAX = 10, HINT = false;
  var woord, geraden, fout, klaar;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;align-items:center;max-width:620px";
  var doek = document.createElement("canvas");
  doek.width = 220; doek.height = 180;
  var stift = doek.getContext("2d");
  var woordEl = document.createElement("div");
  woordEl.style.cssText = "font-family:monospace;font-size:1.8rem;letter-spacing:.3rem";
  var klad = document.createElement("p");
  klad.className = "klad";
  var bord = document.createElement("div");
  bord.style.cssText = "display:flex;flex-wrap:wrap;gap:5px;justify-content:center";
  scherm.appendChild(doek); scherm.appendChild(woordEl); scherm.appendChild(bord); scherm.appendChild(klad);
  vlak.appendChild(scherm);

  function nieuw() {
    woord = WOORDEN[Math.floor(Math.random() * WOORDEN.length)];
    geraden = {}; fout = 0; klaar = false;
    klad.textContent = "Raad het woord van " + woord.length + " letters. Je mag " + MAX + " keer mis.";
    Speelhal.bezig(0);
    teken();
  }

  function raad(letter) {
    if (klaar || geraden[letter]) return;
    geraden[letter] = true;
    if (woord.indexOf(letter) < 0) {
      fout += 1;
      if (HINT) {
        var hint = "Thema: muziek.";
        if (fout === 2) hint = "Het woord heeft " + woord.length + " letters.";
        else if (fout === 3) hint = "Het begint met de letter " + woord.charAt(0).toUpperCase() + ".";
        else if (fout === 4) hint = "Het eindigt op de letter " + woord.charAt(woord.length - 1).toUpperCase() + ".";
        klad.textContent = "Mis! Hint: " + hint;
      }
    }
    teken(); controleer();
  }

  function controleer() {
    if (klaar) return;
    var alles = woord.split("").every(function (l) { return geraden[l]; });
    if (alles) {
      klaar = true;
      klad.textContent = "Goed! Het woord was " + woord + ".";
      Speelhal.klaar({ score: (MAX - fout) * 10, gewonnen: true, detail: fout + " fout" });
    } else if (fout >= MAX) {
      klaar = true;
      klad.textContent = "Helaas. Het woord was " + woord + ".";
      Speelhal.klaar({ score: 0, gewonnen: false, detail: "niet geraden" });
    }
  }

  function teken() {
    stift.clearRect(0, 0, doek.width, doek.height);
    stift.strokeStyle = "#2b3140"; stift.lineWidth = 3;
    stift.beginPath(); stift.moveTo(20, 165); stift.lineTo(110, 165); stift.stroke();
    stift.beginPath(); stift.moveTo(45, 165); stift.lineTo(45, 25); stift.stroke();
    stift.beginPath(); stift.moveTo(45, 25); stift.lineTo(130, 25); stift.stroke();
    stift.beginPath(); stift.moveTo(130, 25); stift.lineTo(130, 45); stift.stroke();
    var x = 130, y = 45;
    stift.lineWidth = 2.5;
    if (fout >= 1) { stift.beginPath(); stift.arc(x, y + 12, 12, 0, Math.PI * 2); stift.stroke(); }
    if (fout >= 2) { stift.beginPath(); stift.moveTo(x, y + 24); stift.lineTo(x, y + 62); stift.stroke(); }
    if (fout >= 3) { stift.beginPath(); stift.moveTo(x, y + 34); stift.lineTo(x - 18, y + 50); stift.stroke(); }
    if (fout >= 4) { stift.beginPath(); stift.moveTo(x, y + 34); stift.lineTo(x + 18, y + 50); stift.stroke(); }
    if (fout >= 5) { stift.beginPath(); stift.moveTo(x, y + 62); stift.lineTo(x - 14, y + 88); stift.stroke(); }
    if (fout >= 6) { stift.beginPath(); stift.moveTo(x, y + 62); stift.lineTo(x + 14, y + 88); stift.stroke(); }
    woordEl.textContent = woord.split("").map(function (l) { return geraden[l] ? l : "_"; }).join(" ");
    bord.innerHTML = "";
    LETTERS.forEach(function (letter) {
      var knop = document.createElement("button");
      knop.type = "button"; knop.className = "knopje klein";
      knop.style.cssText = "width:40px;min-height:44px;text-transform:uppercase;font-weight:600;padding:.3rem 0;";
      if (geraden[letter]) knop.style.cssText += woord.indexOf(letter) >= 0 ? "background:#dcf5e6;color:#0f9d58;" : "background:#fde8e8;color:#c0272d;";
      knop.textContent = letter;
      knop.disabled = !!geraden[letter];
      knop.addEventListener("click", function () { raad(letter); });
      bord.appendChild(knop);
    });
  }

  document.addEventListener("keydown", function (e) {
    var l = e.key.toLowerCase();
    if (/^[a-z]$/.test(l)) raad(l);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
