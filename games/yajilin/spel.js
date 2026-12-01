// Yajilin: pijlen wijzen naar de oplossing.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 7;
  var zwart, pijl, bord, klaar = false, begintijd = 0, zetten = 0;
  var melding = document.createElement("p"); melding.className = "klad";
  melding.textContent = "Klik vakjes zwart. Een pijl met getal telt de zwarte vakjes in die richting.";
  var rooster = document.createElement("div"); rooster.className = "grid";
  vlak.appendChild(melding); vlak.appendChild(rooster);
  var TEKENS = ["\u2191", "\u2193", "\u2190", "\u2192"];

  function maak() {
    zwart = []; pijl = [];
    for (var r = 0; r < N; r++) { zwart.push([]); pijl.push([]); for (var c = 0; c < N; c++) { zwart[r].push(Math.random() < 0.22); pijl[r].push(null); } }
    var gezet = 0;
    for (var poging = 0; poging < 200 && gezet < 5; poging++) {
      var r0 = Math.floor(Math.random() * N), c0 = Math.floor(Math.random() * N);
      if (zwart[r0][c0] || pijl[r0][c0]) continue;
      var dir = Math.floor(Math.random() * 4);
      var tel = 0, r1 = r0, c1 = c0;
      while (true) {
        if (dir === 0) r1--; else if (dir === 1) r1++; else if (dir === 2) c1--; else c1++;
        if (r1 < 0 || c1 < 0 || r1 >= N || c1 >= N) break;
        if (zwart[r1][c1]) tel++;
      }
      pijl[r0][c0] = { dir: dir, tel: tel }; gezet++;
    }
  }

  function teken() {
    rooster.innerHTML = "";
    var m = 46;
    rooster.style.gridTemplateColumns = "repeat(" + N + ", " + m + "px)";
    rooster.style.gap = "2px";
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      var cel = document.createElement("button"); cel.type = "button"; cel.className = "knopje";
      var bg = bord[r][c] ? "#22314d" : (pijl[r][c] ? "#fff3d6" : "#ffffff");
      var tekst = "";
      if (pijl[r][c]) tekst = pijl[r][c].tel + TEKENS[pijl[r][c].dir];
      cel.style.cssText = "width:" + m + "px;height:" + m + "px;padding:0;font-size:0.9rem;background:" + bg + ";color:" + (bord[r][c] ? "#ffffff" : "#10203a") + ";";
      cel.textContent = tekst;
      (function (rr, cc) { cel.addEventListener("click", function () { klik(rr, cc); }); })(r, c);
      rooster.appendChild(cel);
    }
  }

  function klik(r, c) { if (klaar || pijl[r][c]) return; zetten++; bord[r][c] = !bord[r][c]; teken(); tel(); }
  function tel() {
    var goed = 0;
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) if (bord[r][c] === zwart[r][c]) goed++;
    Speelhal.bezig(goed);
    if (goed === N * N) { klaar = true; Speelhal.klaar({ score: Math.round((Date.now() - begintijd) / 1000), tijdMs: Date.now() - begintijd, zetten: zetten, gewonnen: true, detail: "Alle pijlen kloppen" }); }
  }

  function nieuw() {
    maak(); bord = [];
    for (var r = 0; r < N; r++) { bord.push([]); for (var c = 0; c < N; c++) bord[r].push(false); }
    klaar = false; zetten = 0; begintijd = Date.now();
    Speelhal.bezig(0); teken();
  }
  window.spelOpnieuw = nieuw; nieuw();
})();
