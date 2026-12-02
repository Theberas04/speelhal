// Galgje: eten en drinken -- raad het woord letter voor letter.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["BROOD", "KAAS", "APPEL", "SOEP", "KOEK", "MELK", "RIJST", "BOTER", "SUIKER", "TAART"];
  var MAXFOUT = 6;
  var woord, geraden, fout, klaar, beginTijd;

  var canvas = document.createElement("canvas");
  canvas.width = 200; canvas.height = 180;
  canvas.style.width = "min(200px, 60vw)"; canvas.style.height = "auto";
  vlak.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  var kop = document.createElement("p"); kop.className = "klad";
  var woordEl = document.createElement("p");
  woordEl.style.cssText = "font-size:1.8rem;font-weight:700;letter-spacing:.3rem;text-align:center";
  var knoppen = document.createElement("div");
  knoppen.className = "grid";
  knoppen.style.gridTemplateColumns = "repeat(7, minmax(38px, 46px))";
  knoppen.style.gap = "6px";
  vlak.appendChild(kop); vlak.appendChild(woordEl); vlak.appendChild(knoppen);

  function tekenGalg() {
    ctx.clearRect(0, 0, 200, 180);
    ctx.strokeStyle = "#1f2937"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(20, 165); ctx.lineTo(120, 165); ctx.stroke();
    if (fout >= 1) { ctx.beginPath(); ctx.moveTo(50, 165); ctx.lineTo(50, 30); ctx.stroke(); }
    if (fout >= 2) { ctx.beginPath(); ctx.moveTo(50, 30); ctx.lineTo(120, 30); ctx.stroke(); }
    if (fout >= 3) { ctx.beginPath(); ctx.moveTo(120, 30); ctx.lineTo(120, 55); ctx.stroke(); }
    if (fout >= 4) { ctx.beginPath(); ctx.arc(120, 70, 15, 0, Math.PI * 2); ctx.stroke(); }
    if (fout >= 5) { ctx.beginPath(); ctx.moveTo(120, 85); ctx.lineTo(120, 125); ctx.stroke(); }
    if (fout >= 6) { ctx.beginPath(); ctx.moveTo(120, 95); ctx.lineTo(100, 115); ctx.moveTo(120, 95); ctx.lineTo(140, 115); ctx.stroke(); }
  }

  function nieuw() {
    woord = WOORDEN[Math.floor(Math.random() * WOORDEN.length)];
    geraden = []; fout = 0; klaar = false; beginTijd = Date.now();
    kop.textContent = "Raad het woord. Nog " + MAXFOUT + " fouten toegestaan.";
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    tekenGalg();
    var zicht = "";
    for (var i = 0; i < woord.length; i++) zicht += (geraden.indexOf(woord[i]) >= 0 ? woord[i] : "_") + " ";
    woordEl.textContent = zicht.trim();
    knoppen.innerHTML = "";
    for (var c = 65; c <= 90; c++) {
      var l = String.fromCharCode(c);
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      var gebruikt = geraden.indexOf(l) >= 0;
      b.style.cssText = "padding:.55rem;font-weight:700;font-size:.95rem;" +
        "background:" + (gebruikt ? "#eef1f9" : "#fff") + ";";
      b.textContent = l;
      if (!gebruikt) (function (letter) { b.addEventListener("click", function () { raad(letter); }); })(l);
      knoppen.appendChild(b);
    }
  }

  function raad(l) {
    if (klaar || geraden.indexOf(l) >= 0) return;
    geraden.push(l);
    if (woord.indexOf(l) < 0) { fout++; kop.textContent = "Mis: '" + l + "' zit er niet in."; }
    else kop.textContent = "Goed: '" + l + "' zit erin.";
    if (fout >= MAXFOUT) return einde(false);
    var klaarWoord = woord.split("").every(function (ch) { return geraden.indexOf(ch) >= 0; });
    if (klaarWoord) return einde(true);
    teken();
  }

  function einde(gewonnen) {
    klaar = true;
    if (!gewonnen) { for (var i = 0; i < woord.length; i++) if (geraden.indexOf(woord[i]) < 0) geraden.push(woord[i]); }
    teken();
    Speelhal.klaar({ score: gewonnen ? 100 : 0, tijdMs: Date.now() - beginTijd, zetten: geraden.length, gewonnen: gewonnen, detail: gewonnen ? "het woord was " + woord : "het woord was " + woord });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
