// Tafelvoetbal-bord: speel tafelvoetbal op een klein bord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var R = 7, K = 5, DOEL = 3;
  var bal, mijn, comp, klaar, begin, beurt;

  var kader = document.createElement("div");
  kader.style.cssText = "max-width:360px;width:100%;display:flex;flex-direction:column;gap:.6rem;align-items:center;";
  vlak.appendChild(kader);
  var stand = document.createElement("p");
  stand.style.cssText = "margin:0;font-weight:700;font-size:1.1rem;";
  kader.appendChild(stand);
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + K + ", 1fr)";
  rooster.style.width = "100%"; rooster.style.gap = "4px";
  kader.appendChild(rooster);
  var tussen = document.createElement("p");
  tussen.className = "klad"; tussen.style.margin = "0"; tussen.style.minHeight = "1.2em";
  kader.appendChild(tussen);

  function doelvak(r) { return r === 0 || r === R - 1; }
  function teken() {
    rooster.innerHTML = "";
    for (var r = 0; r < R; r++) for (var c = 0; c < K; c++) {
      var d = document.createElement("div");
      var kleur = "#0b6b3a";
      if (r === 0) kleur = "#1e3a8a";
      else if (r === R - 1) kleur = "#7f1d1d";
      d.style.cssText = "aspect-ratio:1;border-radius:6px;background:" + kleur + ";display:grid;place-items:center;";
      if (bal[0] === r && bal[1] === c) {
        var b = document.createElement("span");
        b.style.cssText = "width:70%;height:70%;border-radius:50%;background:#fff;border:2px solid #111;";
        d.appendChild(b);
      }
      if (beurt === 0 && r === bal[0] - 1 && Math.abs(c - bal[1]) <= 1 && c >= 0 && c < K) {
        d.style.outline = "2px solid #fbbf24";
        (function (rr, cc) { d.style.cursor = "pointer"; d.addEventListener("click", function () { schop(rr, cc); }); })(r, c);
      }
      rooster.appendChild(d);
    }
    stand.textContent = "Jij " + mijn + " -- computer " + comp + ". Schiet op het blauwe doel.";
  }
  function schop(r, c) {
    if (klaar || beurt !== 0) return;
    bal = [r, c];
    if (r === 0) {
      mijn++;
      if (mijn >= DOEL) return einde(true);
      bal = [3, 2]; beurt = 1; teken(); return setTimeout(compSchop, 800);
    }
    beurt = 1; teken();
    setTimeout(compSchop, 700);
  }
  function compSchop() {
    if (klaar) return;
    var r = bal[0] + 1;
    var c = bal[1] + (Math.floor(Math.random() * 3) - 1);
    if (c < 0) c = 0; if (c >= K) c = K - 1;
    if (r >= R) { comp++; if (comp >= DOEL) return einde(false); bal = [3, 2]; beurt = 0; teken(); return; }
    bal = [r, c];
    beurt = 0; teken();
  }
  function einde(gewonnen) {
    klaar = true;
    tussen.textContent = gewonnen ? "Gewonnen met " + mijn + "-" + comp + "!" : "Verloren met " + mijn + "-" + comp + ".";
    Speelhal.klaar({ score: mijn, tijdMs: Date.now() - begin, zetten: 0, gewonnen: gewonnen, detail: mijn + "-" + comp });
  }
  function nieuw() {
    bal = [3, 2]; mijn = 0; comp = 0; klaar = false; beurt = 0; begin = Date.now();
    tussen.textContent = "Klik op een gemarkeerd vak om naar voren te schieten.";
    Speelhal.bezig(0); teken();
  }

  window.spelOpnieuw = nieuw; nieuw();
})();