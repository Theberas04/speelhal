// Vakjes tellen: hoeveel vierkanten van elke maat zie je in totaal?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var MATEN = [3, 4, 5], ronde = 0, goed = 0, klaar = false, begin = Date.now(), n = 3;
  var melding = document.createElement("p"); melding.className = "klad";
  var doek = document.createElement("canvas");
  doek.width = 300; doek.height = 300;
  doek.style.cssText = "max-width:100%;";
  var invoer = document.createElement("input");
  invoer.type = "number"; invoer.inputMode = "numeric";
  invoer.style.cssText = "font-size:1.2rem;padding:12px;width:130px;border:1px solid #cfd6e6;border-radius:10px;text-align:center;";
  var knop = document.createElement("button"); knop.type = "button"; knop.className = "knopje";
  knop.textContent = "Klaar"; knop.style.cssText = "aspect-ratio:auto;padding:14px 22px;font-size:1.05rem;";
  var rij = document.createElement("div"); rij.style.cssText = "display:flex;gap:10px;align-items:center;";
  rij.appendChild(invoer); rij.appendChild(knop);
  var vraag = document.createElement("p"); vraag.style.cssText = "font-size:1.05rem;text-align:center;";
  vlak.appendChild(vraag); vlak.appendChild(doek); vlak.appendChild(rij); vlak.appendChild(melding);
  var ctx = doek.getContext("2d");

  function antwoord(nn) { var s = 0; for (var k = 1; k <= nn; k++) s += k * k; return s; }
  function teken() {
    var m = 40, s = (doek.width - 2 * m) / n;
    ctx.clearRect(0, 0, doek.width, doek.height);
    ctx.strokeStyle = "#1b1f2a"; ctx.lineWidth = 2;
    for (var i = 0; i <= n; i++) {
      ctx.beginPath(); ctx.moveTo(m + i * s, m); ctx.lineTo(m + i * s, m + n * s); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(m, m + i * s); ctx.lineTo(m + n * s, m + i * s); ctx.stroke();
    }
  }
  function start() {
    n = MATEN[ronde]; teken();
    vraag.textContent = "Ronde " + (ronde + 1) + ": hoeveel vierkanten van elke maat tel je in totaal?";
    invoer.value = ""; melding.textContent = "";
  }
  function controleer() {
    if (klaar) return;
    var juist = antwoord(n);
    var g = parseInt(invoer.value, 10);
    if (g === juist) { goed++; melding.textContent = "Goed!"; } else { melding.textContent = "Helaas, het zijn er " + juist + "."; }
    ronde++; Speelhal.bezig(goed);
    if (ronde >= MATEN.length) { einde(); return; }
    setTimeout(start, 700);
  }
  function einde() { klaar = true; Speelhal.klaar({ score: goed, tijdMs: Date.now() - begin, zetten: ronde, gewonnen: goed >= 2, detail: goed + " van " + MATEN.length + " goed" }); }
  function nieuw() { ronde = 0; goed = 0; klaar = false; begin = Date.now(); Speelhal.bezig(0); start(); }
  knop.addEventListener("click", controleer);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") controleer(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
