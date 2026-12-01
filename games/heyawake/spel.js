// Heyawake: kamers vullen volgens de getallen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 7;
  var kamer, oplossing, bord, nummerCel, klaar = false, begintijd = 0, zetten = 0;
  var melding = document.createElement("p"); melding.className = "klad";
  melding.textContent = "Klik vakjes zwart. Het getal in een kamer zegt hoeveel zwarte vakjes er horen.";
  var rooster = document.createElement("div"); rooster.className = "grid";
  vlak.appendChild(melding); vlak.appendChild(rooster);
  function buren(r, c) { var u = []; if (r > 0) u.push([r - 1, c]); if (r < N - 1) u.push([r + 1, c]); if (c > 0) u.push([r, c - 1]); if (c < N - 1) u.push([r, c + 1]); return u; }

  function maak() {
    kamer = []; oplossing = []; nummerCel = [];
    for (var r = 0; r < N; r++) { kamer.push([]); oplossing.push([]); nummerCel.push([]); for (var c = 0; c < N; c++) { kamer[r].push(-1); oplossing[r][c] = false; nummerCel[r].push(0); } }
    var kamers = [];
    var aantal = 4 + Math.floor(Math.random() * 3);
    for (var k = 0; k < aantal; k++) {
      var vrij = [];
      for (var r2 = 0; r2 < N; r2++) for (var c2 = 0; c2 < N; c2++) if (kamer[r2][c2] === -1) vrij.push([r2, c2]);
      if (!vrij.length) break;
      var zaad = vrij[Math.floor(Math.random() * vrij.length)];
      var doel = 3 + Math.floor(Math.random() * 5);
      var cellen = [zaad]; kamer[zaad[0]][zaad[1]] = k;
      var stap = 0;
      while (cellen.length < doel && stap < 60) {
        stap++;
        var opties = [];
        cellen.forEach(function (cel) { buren(cel[0], cel[1]).forEach(function (b) { if (kamer[b[0]][b[1]] === -1 && opties.indexOf(b) < 0) opties.push(b); }); });
        if (!opties.length) break;
        var keuze = opties[Math.floor(Math.random() * opties.length)];
        kamer[keuze[0]][keuze[1]] = k; cellen.push(keuze);
      }
      kamers.push(cellen);
    }
    for (var r3 = 0; r3 < N; r3++) for (var c3 = 0; c3 < N; c3++) if (kamer[r3][c3] === -1) { kamer[r3][c3] = kamers.length; kamers.push([[r3, c3]]); }
    kamers.forEach(function (cellen) {
      var maxAantal = Math.floor(cellen.length / 2);
      var aantal2 = Math.floor(Math.random() * (maxAantal + 1));
      var geplaatst = 0, poging = 0;
      while (geplaatst < aantal2 && poging < 80) {
        poging++;
        var cel = cellen[Math.floor(Math.random() * cellen.length)];
        var mag = !oplossing[cel[0]][cel[1]];
        buren(cel[0], cel[1]).forEach(function (b) { if (oplossing[b[0]][b[1]]) mag = false; });
        if (mag) { oplossing[cel[0]][cel[1]] = true; geplaatst++; }
      }
      var beste = cellen[0];
      cellen.forEach(function (cel) { if (cel[0] * N + cel[1] < beste[0] * N + beste[1]) beste = cel; });
      nummerCel[beste[0]][beste[1]] = geplaatst;
    });
  }

  function teken() {
    rooster.innerHTML = "";
    var m = 46;
    rooster.style.gridTemplateColumns = "repeat(" + N + ", " + m + "px)";
    rooster.style.gap = "0";
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      var cel = document.createElement("button"); cel.type = "button"; cel.className = "knopje";
      cel.style.cssText = "width:" + m + "px;height:" + m + "px;padding:2px;position:relative;font-size:1rem;border-radius:0;background:" + (bord[r][c] ? "#22314d" : "#ffffff") + ";color:" + (bord[r][c] ? "#ffffff" : "#10203a") + ";";
      var id = kamer[r][c];
      if (r === 0 || kamer[r - 1][c] !== id) cel.style.borderTop = "2px solid #8fa2c4";
      if (c === 0 || kamer[r][c - 1] !== id) cel.style.borderLeft = "2px solid #8fa2c4";
      if (r === N - 1 || kamer[r + 1][c] !== id) cel.style.borderBottom = "2px solid #8fa2c4";
      if (c === N - 1 || kamer[r][c + 1] !== id) cel.style.borderRight = "2px solid #8fa2c4";
      cel.innerHTML = nummerCel[r][c] > 0 ? "<span style='font-size:0.8rem;color:" + (bord[r][c] ? "#ffe6a3" : "#5a6b88") + ";'>" + nummerCel[r][c] + "</span>" : "";
      (function (rr, cc) { cel.addEventListener("click", function () { klik(rr, cc); }); })(r, c);
      rooster.appendChild(cel);
    }
  }

  function klik(r, c) { if (klaar) return; zetten++; bord[r][c] = !bord[r][c]; teken(); tel(); }
  function tel() {
    var goed = 0;
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) if (bord[r][c] === oplossing[r][c]) goed++;
    Speelhal.bezig(goed);
    if (goed === N * N) { klaar = true; Speelhal.klaar({ score: Math.round((Date.now() - begintijd) / 1000), tijdMs: Date.now() - begintijd, zetten: zetten, gewonnen: true, detail: "Alle kamers kloppen" }); }
  }

  function nieuw() {
    maak(); bord = [];
    for (var r = 0; r < N; r++) { bord.push([]); for (var c = 0; c < N; c++) bord[r].push(false); }
    klaar = false; zetten = 0; begintijd = Date.now();
    Speelhal.bezig(0); teken();
  }
  window.spelOpnieuw = nieuw; nieuw();
})();
