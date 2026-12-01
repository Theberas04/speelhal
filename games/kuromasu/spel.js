// Kuromasu: zwarte vakjes met zichtlijnen.
// Een getal op een wit vakje telt alle witte vakjes die het kan zien,
// horizontaal en verticaal tot aan een zwart vakje of de rand.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 7;
  var zwart, clue, bord, klaar = false, begintijd = 0, zetten = 0;
  var melding = document.createElement("p"); melding.className = "klad";
  melding.textContent = "Klik: onbekend -> zwart -> wit. Een getal telt alle witte vakjes die het van daaruit kan zien.";
  var rooster = document.createElement("div"); rooster.className = "grid";
  vlak.appendChild(melding); vlak.appendChild(rooster);

  function zicht(r, c) {
    var tel = 1, i, j;
    i = r - 1; while (i >= 0 && !zwart[i][c]) { tel++; i--; }
    i = r + 1; while (i < N && !zwart[i][c]) { tel++; i++; }
    j = c - 1; while (j >= 0 && !zwart[r][j]) { tel++; j--; }
    j = c + 1; while (j < N && !zwart[r][j]) { tel++; j++; }
    return tel;
  }

  function maak() {
    zwart = []; clue = [];
    for (var r = 0; r < N; r++) { zwart.push([]); clue.push([]); for (var c = 0; c < N; c++) { zwart[r].push(Math.random() < 0.28); clue[r].push(0); } }
    for (var r2 = 0; r2 < N; r2++) for (var c2 = 0; c2 < N; c2++) if (!zwart[r2][c2]) clue[r2][c2] = zicht(r2, c2);
  }

  function teken() {
    rooster.innerHTML = "";
    var m = 46;
    rooster.style.gridTemplateColumns = "repeat(" + N + ", " + m + "px)";
    rooster.style.gap = "2px";
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      var cel = document.createElement("button"); cel.type = "button"; cel.className = "knopje";
      var vast = clue[r][c] > 0;
      var bg = bord[r][c] === 1 ? "#22314d" : bord[r][c] === 2 ? "#ffffff" : "#eef2f8";
      if (vast) bg = "#fff3d6";
      cel.style.cssText = "width:" + m + "px;height:" + m + "px;padding:0;font-size:1.05rem;background:" + bg + ";color:" + (bord[r][c] === 1 ? "#ffffff" : "#10203a") + ";";
      cel.textContent = vast ? clue[r][c] : "";
      (function (rr, cc, vst) { cel.addEventListener("click", function () { klik(rr, cc, vst); }); })(r, c, vast);
      rooster.appendChild(cel);
    }
  }

  function klik(r, c, vast) { if (klaar || vast) return; zetten++; bord[r][c] = (bord[r][c] + 1) % 3; teken(); tel(); }
  function tel() {
    var goed = 0;
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) { var moet = zwart[r][c] ? 1 : 2; if (bord[r][c] === moet) goed++; }
    Speelhal.bezig(goed);
    if (goed === N * N) { klaar = true; Speelhal.klaar({ score: Math.round((Date.now() - begintijd) / 1000), tijdMs: Date.now() - begintijd, zetten: zetten, gewonnen: true, detail: "Alle vakjes kloppen" }); }
  }

  function nieuw() {
    maak(); bord = [];
    for (var r = 0; r < N; r++) { bord.push([]); for (var c = 0; c < N; c++) bord[r].push(clue[r][c] > 0 ? 2 : 0); }
    klaar = false; zetten = 0; begintijd = Date.now();
    Speelhal.bezig(0); teken();
  }
  window.spelOpnieuw = nieuw; nieuw();
})();
