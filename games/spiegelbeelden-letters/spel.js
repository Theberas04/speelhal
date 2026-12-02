// Spiegelbeelden: letters. Welke letter is links-rechts gespiegeld?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var LETTERS = ["F","G","J","L","P","R","S","Z","2","3","5","7"];
  var AANTAL = 8, vraag = 0, score = 0, klaarV = false;
  var voorbeeld = document.createElement("div"); voorbeeld.style.cssText = "display:flex;justify-content:center;"; vlak.appendChild(voorbeeld);
  var regel = document.createElement("p"); regel.className = "klad"; vlak.appendChild(regel);
  var optiesVak = document.createElement("div"); optiesVak.style.cssText = "display:grid;grid-template-columns:repeat(4,110px);gap:10px;justify-content:center;"; vlak.appendChild(optiesVak);
  function tekenCanvas(letter, mode) {
    var c = document.createElement("canvas"); c.width = 90; c.height = 90;
    var g = c.getContext("2d");
    g.save(); g.translate(45, 45);
    if (mode === "spiegel") g.scale(-1, 1);
    else if (mode === "draai180") g.rotate(Math.PI);
    else if (mode === "bovenonder") g.scale(1, -1);
    g.fillStyle = "#2563eb"; g.font = "bold 64px system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText(letter, 0, 4);
    g.restore();
    return c;
  }
  function schud(l) { for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = l[i]; l[i] = l[j]; l[j] = t; } return l; }
  function nieuw() { vraag = 0; score = 0; klaarV = false; Speelhal.bezig(0); volgende(); }
  function volgende() {
    if (klaarV) return;
    if (vraag >= AANTAL) { klaarV = true; return einde(); }
    var letter = LETTERS[Math.floor(Math.random() * LETTERS.length)];
    voorbeeld.innerHTML = ""; voorbeeld.appendChild(tekenCanvas(letter, "normaal"));
    regel.textContent = "Vraag " + (vraag + 1) + " van " + AANTAL + ": welke is de spiegeling (links-rechts)?";
    var modes = schud(["spiegel", "normaal", "draai180", "bovenonder"]);
    optiesVak.innerHTML = "";
    modes.forEach(function (m) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje"; b.style.cssText = "padding:6px;border-radius:12px;";
      b.appendChild(tekenCanvas(letter, m));
      b.addEventListener("click", function () { kies(m === "spiegel"); });
      optiesVak.appendChild(b);
    });
  }
  function kies(goed) { if (goed) { score += 10; Speelhal.bezig(score); } vraag++; volgende(); }
  function einde() { regel.textContent = "Klaar: " + score + " punten."; Speelhal.klaar({ score: score, gewonnen: score >= AANTAL * 5, detail: score + " punten" }); }
  window.spelOpnieuw = nieuw; nieuw();
})();
