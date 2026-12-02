// Kubus ontvouwen: welke zijde komt tegenover de gevraagde zijde?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  // Bouwplaat: cijfers op een raster; 3 in het midden met vier buren en 6 eronder.
  var CELLEN = [[1, 0, 1], [1, 1, 1], [0, 1, 0], [0, 1, 0]];
  var CIJFERS = [[null, 1, null], [2, 3, 4], [null, 5, null], [null, 6, null]];
  var OVER = { 1: 5, 5: 1, 2: 4, 4: 2, 3: 6, 6: 3 };
  var gevraagd = 1, klaar = false, bezig = false, goed = 0, ronde = 0, begin = Date.now();
  var vraag = document.createElement("p"); vraag.style.cssText = "font-size:1.05rem;text-align:center;";
  var net = document.createElement("div"); net.className = "grid"; net.style.cssText = "grid-template-columns:repeat(3,60px);gap:4px;justify-content:center;";
  var bord = document.createElement("div"); bord.className = "grid"; bord.style.cssText = "grid-template-columns:repeat(3,1fr);gap:10px;max-width:440px;width:100%;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(vraag); vlak.appendChild(net); vlak.appendChild(bord); vlak.appendChild(melding);

  function tekenNet() {
    net.innerHTML = "";
    for (var r = 0; r < 4; r++) for (var c = 0; c < 3; c++) {
      var t = document.createElement("div");
      var cijfer = CIJFERS[r][c];
      t.style.cssText = "width:60px;height:60px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-weight:700;" +
        (cijfer ? "background:#dbe7ff;border:1px solid #2563eb;" : "background:transparent;border:1px dashed #e6e8f0;");
      if (cijfer) t.textContent = cijfer;
      net.appendChild(t);
    }
  }
  function start() {
    gevraagd = 1 + Math.floor(Math.random() * 6);
    var juist = OVER[gevraagd];
    vraag.textContent = "Ronde " + (ronde + 1) + ": welke zijde komt tegenover " + gevraagd + "?";
    var opties = [juist], poging = 0;
    while (opties.length < 3 && poging < 40) { poging++; var k = 1 + Math.floor(Math.random() * 6); if (opties.indexOf(k) < 0 && k !== gevraagd) opties.push(k); }
    opties.sort(function () { return Math.random() - 0.5; });
    bord.innerHTML = "";
    opties.forEach(function (w) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "aspect-ratio:auto;padding:16px;font-size:1.4rem;font-weight:700;";
      b.textContent = w;
      b.addEventListener("click", function () { antwoord(w, juist); });
      bord.appendChild(b);
    });
    melding.textContent = "";
  }
  function antwoord(g, juist) {
    if (klaar || bezig) return;
    bezig = true;
    if (g === juist) { goed++; melding.textContent = "Goed!"; } else { melding.textContent = "Helaas, het is " + juist + "."; }
    ronde++; Speelhal.bezig(goed);
    if (ronde >= 4) { einde(); return; }
    setTimeout(function () { bezig = false; start(); }, 700);
  }
  function einde() { klaar = true; Speelhal.klaar({ score: goed, tijdMs: Date.now() - begin, zetten: ronde, gewonnen: goed >= 3, detail: goed + " van 4 goed" }); }
  function nieuw() { ronde = 0; goed = 0; klaar = false; bezig = false; begin = Date.now(); tekenNet(); Speelhal.bezig(0); start(); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
