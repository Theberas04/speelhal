// Shikaku: verdeel het bord in rechthoeken met het juiste getal.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 8;
  var rects, dek, label, bord, start, klaar = false, begintijd = 0, zetten = 0;
  var melding = document.createElement("p"); melding.className = "klad";
  melding.textContent = "Klik twee hoeken om een rechthoek te tekenen met precies één getal erin en de juiste oppervlakte.";
  var rooster = document.createElement("div"); rooster.className = "grid";
  vlak.appendChild(melding); vlak.appendChild(rooster);

  function maak() {
    var bezet = [];
    for (var r = 0; r < N; r++) { bezet.push([]); for (var c = 0; c < N; c++) bezet[r].push(false); }
    rects = [];
    for (var poging = 0; poging < 3000; poging++) {
      var vrij = [];
      for (var r2 = 0; r2 < N; r2++) for (var c2 = 0; c2 < N; c2++) if (!bezet[r2][c2]) vrij.push([r2, c2]);
      if (!vrij.length) break;
      var anker = vrij[Math.floor(Math.random() * vrij.length)];
      var opties = [];
      for (var h = 1; h <= 5; h++) for (var w = 1; w <= 5; w++) {
        if (anker[0] + h > N || anker[1] + w > N) continue;
        var ok = true;
        for (var i = 0; i < h; i++) for (var j = 0; j < w; j++) if (bezet[anker[0] + i][anker[1] + j]) ok = false;
        if (ok) opties.push([h, w]);
      }
      if (!opties.length) opties = [[1, 1]];
      var keuze = opties[Math.floor(Math.random() * opties.length)];
      var cellen = [];
      for (var a = 0; a < keuze[0]; a++) for (var b = 0; b < keuze[1]; b++) { bezet[anker[0] + a][anker[1] + b] = true; cellen.push([anker[0] + a, anker[1] + b]); }
      rects.push({ cellen: cellen, area: keuze[0] * keuze[1], klaar: false });
    }
  }

  function teken() {
    rooster.innerHTML = "";
    var m = 42;
    rooster.style.gridTemplateColumns = "repeat(" + N + ", " + m + "px)";
    rooster.style.gap = "2px";
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      var cel = document.createElement("button"); cel.type = "button"; cel.className = "knopje";
      var bg = "#ffffff", tekst = "";
      for (var i = 0; i < rects.length; i++) {
        var rr = rects[i];
        if (!rr.klaar) continue;
        for (var k = 0; k < rr.cellen.length; k++) if (rr.cellen[k][0] === r && rr.cellen[k][1] === c) { bg = "#cdeecb"; }
      }
      var lbl = 0;
      for (var j = 0; j < rects.length; j++) { if (rects[j].klaar) continue; var lc = rects[j].cellen[0]; if (rects[j].area >= 1) { var beste = rects[j].cellen[0]; rects[j].cellen.forEach(function (x) { if (x[0] * N + x[1] < beste[0] * N + beste[1]) beste = x; }); if (beste[0] === r && beste[1] === c) lbl = rects[j].area; } }
      cel.style.cssText = "width:" + m + "px;height:" + m + "px;padding:0;font-size:1rem;background:" + bg + ";";
      if (start && start[0] === r && start[1] === c) cel.style.outline = "3px solid #2f6df6";
      cel.textContent = lbl > 0 ? lbl : "";
      (function (rr2, cc) { cel.addEventListener("click", function () { klik(rr2, cc); }); })(r, c);
      rooster.appendChild(cel);
    }
  }

  function klik(r, c) {
    if (klaar) return;
    if (!start) { start = [r, c]; melding.textContent = "Kies nu de tegenoverliggende hoek."; teken(); return; }
    var r1 = Math.min(start[0], r), r2 = Math.max(start[0], r), c1 = Math.min(start[1], c), c2 = Math.max(start[1], c);
    var cellen = [];
    for (var i = r1; i <= r2; i++) for (var j = c1; j <= c2; j++) cellen.push([i, j]);
    var gevonden = -1;
    for (var k = 0; k < rects.length; k++) {
      if (rects[k].klaar) continue;
      if (rects[k].cellen.length !== cellen.length) continue;
      var gelijk = true;
      for (var a = 0; a < cellen.length; a++) { var hit = false; for (var b = 0; b < rects[k].cellen.length; b++) if (rects[k].cellen[b][0] === cellen[a][0] && rects[k].cellen[b][1] === cellen[a][1]) hit = true; if (!hit) gelijk = false; }
      if (gelijk) { gevonden = k; break; }
    }
    start = null;
    if (gevonden >= 0) { rects[gevonden].klaar = true; zetten++; melding.textContent = "Mooi, die klopt. Teken de volgende."; teken(); tel(); }
    else { melding.textContent = "Die rechthoek klopt niet met een getal. Probeer opnieuw."; teken(); }
  }

  function tel() {
    var klaarAantal = 0;
    rects.forEach(function (rr) { if (rr.klaar) klaarAantal++; });
    Speelhal.bezig(klaarAantal);
    if (klaarAantal === rects.length) { klaar = true; Speelhal.klaar({ score: Math.round((Date.now() - begintijd) / 1000), tijdMs: Date.now() - begintijd, zetten: zetten, gewonnen: true, detail: "Alle rechthoeken gevonden" }); }
  }

  function nieuw() { maak(); start = null; klaar = false; zetten = 0; begintijd = Date.now(); Speelhal.bezig(0); teken(); }
  window.spelOpnieuw = nieuw; nieuw();
})();
