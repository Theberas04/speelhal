// Woorden sorteren: sleep elk woord naar de juiste groep.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var GROEPEN = [["Met een bal", ["VOETBAL", "BASKETBAL", "BALLON"]], ["Om te rijden", ["FIETSEN", "STEP", "SKATEBOARD"]], ["Op de speelplaats", ["SCHOMMEL", "GLIJBAAN", "WIPWAP"]], ["Met vrienden", ["TIKKERTJE", "VERSTOPPERTJE", "KNIKKER"]]];
  var kop = document.createElement("p"); kop.className = "klad";
  var poolvak = document.createElement("div"); poolvak.style.cssText = "display:flex;flex-wrap:wrap;gap:.4rem;justify-content:center;max-width:520px;";
  var groepen = document.createElement("div"); groepen.className = "grid"; groepen.style.marginTop = ".8rem"; groepen.style.gap = ".6rem";
  vlak.appendChild(kop); vlak.appendChild(poolvak); vlak.appendChild(groepen);
  var pool, gevuld, gekozen, score, fout, begin, klaar;
  function nieuw() {
    pool = []; GROEPEN.forEach(function (g, gi) { g[1].forEach(function (w) { pool.push({ w: w, gi: gi }); }); });
    for (var i = pool.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
    gevuld = GROEPEN.map(function () { return []; });
    gekozen = null; score = 0; fout = 0; begin = Date.now(); klaar = false; Speelhal.bezig(0); teken();
  }
  function teken() {
    kop.textContent = "Tik een woord, tik dan de groep waar het bij hoort.";
    poolvak.innerHTML = "";
    pool.forEach(function (it) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein"; b.style.fontWeight = "700"; b.textContent = it.w;
      if (gekozen === it) { b.style.background = "#2563eb"; b.style.color = "#fff"; }
      b.addEventListener("click", function () { if (klaar) return; gekozen = it; teken(); });
      poolvak.appendChild(b);
    });
    groepen.style.gridTemplateColumns = "repeat(auto-fit, minmax(140px, 1fr))";
    groepen.innerHTML = "";
    GROEPEN.forEach(function (g, gi) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "text-align:left;min-height:70px;vertical-align:top;";
      b.innerHTML = "<b>" + g[0] + "</b><br>" + gevuld[gi].map(function (x) { return x.w; }).join(", ");
      b.addEventListener("click", function () { kies(gi); });
      groepen.appendChild(b);
    });
  }
  function kies(gi) {
    if (!gekozen || klaar) return;
    if (gekozen.gi === gi) { gevuld[gi].push(gekozen); score += 10; Speelhal.bezig(score); pool.splice(pool.indexOf(gekozen), 1); gekozen = null; teken(); if (!pool.length) eindig(); }
    else { fout++; gekozen = null; kop.textContent = "Dat hoort niet bij die groep."; teken(); }
  }
  function eindig() { klaar = true; Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: fout === 0, detail: "alles gesorteerd" }); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
