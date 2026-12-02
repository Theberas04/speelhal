// Galgje: raad het woord letter voor letter. Zes fouten en het is gedaan.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["TUIN", "HUIS", "BLOEM", "BOOM", "RAAM", "DEUR", "GRAS", "HEG", "DAK", "LAMP", "STOEL", "KAST"];
  var HINTS = {"TUIN": "buiten bij het huis", "HUIS": "daar woon je", "BLOEM": "kleurig, in een vaas", "BOOM": "heeft takken en bladeren", "RAAM": "om naar buiten te kijken", "DEUR": "daar ga je door naar binnen", "GRAS": "groen tapijt in de tuin", "HEG": "groene afscheiding", "DAK": "bovenop het huis", "LAMP": "geeft licht", "STOEL": "om op te zitten", "KAST": "om kleren in te leggen"};
  var ALF = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  var woord = "", geraden = [], fout = 0, klaar = false, startTijd = 0, eerste = true;
  var MAX = 6;

  var doek = document.createElement("canvas"); doek.width = 220; doek.height = 240;
  doek.style.cssText = "background:#f7f8fc;border-radius:12px;";
  var ctx = doek.getContext("2d");
  var woordEl = document.createElement("p"); woordEl.className = "vraag";
  woordEl.style.cssText = "font-size:1.6rem;letter-spacing:6px;font-family:monospace;";
  var hintEl = document.createElement("p"); hintEl.className = "klad";
  var bord = document.createElement("div"); bord.className = "grid";
  bord.style.gridTemplateColumns = "repeat(7, 44px)"; bord.style.gap = "6px"; bord.style.justifyContent = "center";
  vlak.appendChild(doek); vlak.appendChild(woordEl); vlak.appendChild(hintEl); vlak.appendChild(bord);

  function tekenGalg() {
    ctx.clearRect(0, 0, 220, 240);
    ctx.strokeStyle = "#4b5563"; ctx.lineWidth = 5; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(20, 225); ctx.lineTo(140, 225); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(55, 225); ctx.lineTo(55, 25); ctx.lineTo(150, 25); ctx.lineTo(150, 50); ctx.stroke();
    ctx.strokeStyle = "#b45309";
    if (fout >= 1) { ctx.beginPath(); ctx.arc(150, 68, 18, 0, Math.PI * 2); ctx.stroke(); }
    if (fout >= 2) { ctx.beginPath(); ctx.moveTo(150, 86); ctx.lineTo(150, 160); ctx.stroke(); }
    if (fout >= 3) { ctx.beginPath(); ctx.moveTo(150, 100); ctx.lineTo(122, 130); ctx.stroke(); }
    if (fout >= 4) { ctx.beginPath(); ctx.moveTo(150, 100); ctx.lineTo(178, 130); ctx.stroke(); }
    if (fout >= 5) { ctx.beginPath(); ctx.moveTo(150, 160); ctx.lineTo(124, 200); ctx.stroke(); }
    if (fout >= 6) { ctx.beginPath(); ctx.moveTo(150, 160); ctx.lineTo(176, 200); ctx.stroke(); }
  }
  function tekenWoord() {
    var uit = woord.split("").map(function (l) { return geraden.indexOf(l) >= 0 ? l : "_"; }).join(" ");
    woordEl.textContent = uit;
  }
  function teken() {
    tekenGalg();
    tekenWoord();
    if (fout > 0) hintEl.textContent = "Hint: " + (HINTS[woord] || "");
    bord.innerHTML = "";
    ALF.forEach(function (l) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "width:44px;height:44px;font-weight:700;padding:0;";
      b.textContent = l;
      if (geraden.indexOf(l) >= 0) { b.style.opacity = "0.35"; }
      b.addEventListener("click", function () { raad(l); });
      bord.appendChild(b);
    });
  }
  function raad(l) {
    if (klaar || geraden.indexOf(l) >= 0) return;
    if (eerste) { eerste = false; startTijd = Date.now(); }
    geraden.push(l);
    if (woord.indexOf(l) < 0) fout++;
    Speelhal.bezig(geraden.length);
    teken();
    if (woord.split("").every(function (k) { return geraden.indexOf(k) >= 0; })) einde(true);
    else if (fout >= MAX) einde(false);
  }
  function einde(gewonnen) {
    klaar = true;
    Speelhal.klaar({ score: geraden.length, tijdMs: Date.now() - startTijd, zetten: fout,
      gewonnen: gewonnen, detail: gewonnen ? "geraden met " + fout + " fouten" : "het woord was " + woord });
  }
  function nieuw() {
    woord = WOORDEN[Math.floor(Math.random() * WOORDEN.length)];
    geraden = []; fout = 0; klaar = false; eerste = true; hintEl.textContent = "";
    Speelhal.bezig(0); teken();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
