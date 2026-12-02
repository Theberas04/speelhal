// Galgenraden: raad het woord letter voor letter.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["APPEL", "FIETS", "MOLEN", "TREIN", "ZOMER", "KONING", "BLOEM", "SCHAAP", "TUIN", "BROOD"];
  var LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  var woord, geraden, fout, klaar, begin;

  var kader = document.createElement("div");
  kader.style.cssText = "max-width:540px;width:100%;display:flex;flex-direction:column;gap:.6rem;align-items:center;";
  vlak.appendChild(kader);
  var doek = document.createElement("canvas");
  doek.width = 160; doek.height = 170;
  doek.style.cssText = "width:160px;height:170px;background:#fff;border:1px solid #e6e8f0;border-radius:10px;";
  kader.appendChild(doek);
  var patroon = document.createElement("p");
  patroon.style.cssText = "margin:0;font-size:1.6rem;letter-spacing:.3em;font-weight:700;";
  kader.appendChild(patroon);
  var toetsen = document.createElement("div");
  toetsen.className = "grid"; toetsen.style.gridTemplateColumns = "repeat(9, 1fr)"; toetsen.style.width = "100%";
  kader.appendChild(toetsen);
  var tussen = document.createElement("p");
  tussen.className = "klad"; tussen.style.margin = "0"; tussen.style.minHeight = "1.2em";
  kader.appendChild(tussen);

  function tekenGalg() {
    var g = doek.getContext("2d");
    g.clearRect(0, 0, 160, 170);
    g.strokeStyle = "#1b1f2a"; g.lineWidth = 3;
    g.beginPath(); g.moveTo(20, 155); g.lineTo(90, 155); g.stroke();          // grond
    if (fout > 0) { g.beginPath(); g.moveTo(45, 155); g.lineTo(45, 25); g.stroke(); }  // paal
    if (fout > 1) { g.beginPath(); g.moveTo(45, 25); g.lineTo(105, 25); g.stroke(); }  // balk
    if (fout > 2) { g.beginPath(); g.moveTo(105, 25); g.lineTo(105, 45); g.stroke(); } // touw
    if (fout > 3) { g.beginPath(); g.arc(105, 58, 13, 0, Math.PI * 2); g.stroke(); }   // hoofd
    if (fout > 4) { g.beginPath(); g.moveTo(105, 71); g.lineTo(105, 115); g.stroke(); } // lijf
    if (fout > 5) {
      g.beginPath(); g.moveTo(105, 80); g.lineTo(85, 95); g.moveTo(105, 80); g.lineTo(125, 95); g.stroke(); // armen
      g.beginPath(); g.moveTo(105, 115); g.lineTo(88, 145); g.moveTo(105, 115); g.lineTo(122, 145); g.stroke(); // benen
    }
  }
  function teken() {
    tekenGalg();
    patroon.textContent = woord.split("").map(function (l) { return geraden.indexOf(l) >= 0 ? l : "_"; }).join(" ");
    toetsen.innerHTML = "";
    LETTERS.forEach(function (l) {
      var knop = document.createElement("button");
      knop.type = "button"; knop.className = "knopje klein"; knop.textContent = l;
      knop.style.cssText = "aspect-ratio:auto;padding:.3rem 0;min-height:32px;font-size:.92rem;";
      var gebruikt = geraden.indexOf(l) >= 0;
      if (gebruikt) { knop.disabled = true; knop.style.opacity = ".4"; }
      knop.addEventListener("click", function () { raad(l); });
      toetsen.appendChild(knop);
    });
    var over = 6 - fout;
    tussen.textContent = gewonnen() ? "" : ("Nog " + over + " fouten toegestaan.");
  }
  function gewonnen() { return woord.split("").every(function (l) { return geraden.indexOf(l) >= 0; }); }
  function raad(l) {
    if (klaar || geraden.indexOf(l) >= 0) return;
    geraden.push(l);
    if (woord.indexOf(l) < 0) fout++;
    Speelhal.bezig(Math.max(0, (6 - fout) * 10));
    if (gewonnen()) return einde(true);
    if (fout >= 6) return einde(false);
    teken();
  }
  function einde(gew) {
    klaar = true;
    tussen.textContent = gew ? "Geraden: " + woord + "!" : "Helaas, het woord was " + woord + ".";
    patroon.textContent = woord.split("").join(" ");
    Speelhal.klaar({ score: gew ? Math.max(0, (6 - fout) * 10) : 0, tijdMs: Date.now() - begin, zetten: geraden.length, gewonnen: gew, detail: gew ? "geraden met " + fout + " fouten" : "niet geraden" });
  }
  function nieuw() {
    woord = WOORDEN[Math.floor(Math.random() * WOORDEN.length)];
    geraden = []; fout = 0; klaar = false; begin = Date.now();
    tussen.textContent = "";
    Speelhal.bezig(60); teken();
  }

  window.spelOpnieuw = nieuw; nieuw();
})();