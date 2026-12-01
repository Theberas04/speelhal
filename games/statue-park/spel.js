// Statue Park: beelden in het park plaatsen zonder ze te laten zien.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 8;
  var oplossing, bord, gegeven, klaar = false, begintijd = 0, zetten = 0, aantal = 0;
  var melding = document.createElement("p"); melding.className = "klad";
  var rooster = document.createElement("div"); rooster.className = "grid";
  vlak.appendChild(melding); vlak.appendChild(rooster);
  var VORMEN = [
    [[0, 0], [0, 1], [0, 2], [0, 3]],
    [[0, 0], [1, 0], [0, 1], [1, 1]],
    [[0, 0], [1, 0], [2, 0], [2, 1]],
    [[0, 0], [0, 1], [1, 1], [1, 2]],
    [[0, 0], [1, 0], [1, 1], [2, 1]],
    [[0, 0], [1, 0], [2, 0], [1, 1]]
  ];
  function buur(r, c) { var u = []; if (r > 0) u.push([r - 1, c]); if (r < N - 1) u.push([r + 1, c]); if (c > 0) u.push([r, c - 1]); if (c < N - 1) u.push([r, c + 1]); return u; }
  function vrij(cellen) {
    for (var i = 0; i < cellen.length; i++) {
      var r = cellen[i][0], c = cellen[i][1];
      if (r < 0 || c < 0 || r >= N || c >= N || oplossing[r][c]) return false;
      var b = buur(r, c);
      for (var j = 0; j < b.length; j++) if (oplossing[b[j][0]][b[j][1]]) return false;
    }
    return true;
  }

  function maak() {
    oplossing = [];
    for (var r = 0; r < N; r++) { oplossing.push([]); for (var c = 0; c < N; c++) oplossing[r].push(false); }
    aantal = 0;
    for (var poging = 0; poging < 400 && aantal < 3; poging++) {
      var vorm = VORMEN[Math.floor(Math.random() * VORMEN.length)];
      var r0 = Math.floor(Math.random() * N), c0 = Math.floor(Math.random() * N);
      var cellen = vorm.map(function (d) { return [r0 + d[0], c0 + d[1]]; });
      if (vrij(cellen)) { cellen.forEach(function (x) { oplossing[x[0]][x[1]] = true; }); aantal++; }
    }
    if (aantal === 0) { for (var k = 0; k < 4; k++) oplossing[1][1 + k] = true; aantal = 1; }
  }

  function teken() {
    rooster.innerHTML = "";
    var m = 42;
    rooster.style.gridTemplateColumns = "repeat(" + N + ", " + m + "px)";
    rooster.style.gap = "2px";
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      var cel = document.createElement("button"); cel.type = "button"; cel.className = "knopje";
      cel.style.cssText = "width:" + m + "px;height:" + m + "px;padding:0;background:" + (bord[r][c] ? "#22314d" : "#ffffff") + ";border-radius:3px;";
      (function (rr, cc) { cel.addEventListener("click", function () { klik(rr, cc); }); })(r, c);
      rooster.appendChild(cel);
    }
  }

  function klik(r, c) { if (klaar) return; zetten++; bord[r][c] = !bord[r][c]; teken(); tel(); }
  function tel() {
    var goed = 0;
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) if (bord[r][c] === oplossing[r][c]) goed++;
    Speelhal.bezig(goed);
    if (goed === N * N) { klaar = true; Speelhal.klaar({ score: Math.round((Date.now() - begintijd) / 1000), tijdMs: Date.now() - begintijd, zetten: zetten, gewonnen: true, detail: "Alle " + aantal + " beelden staan op hun plek" }); }
  }

  function nieuw() {
    maak(); bord = [];
    for (var r = 0; r < N; r++) { bord.push([]); for (var c = 0; c < N; c++) bord[r].push(false); }
    klaar = false; zetten = 0; begintijd = Date.now();
    melding.textContent = "Plaats " + aantal + " beelden (steentjes) zodat ze nergens aan elkaar raken.";
    Speelhal.bezig(0); teken();
  }
  window.spelOpnieuw = nieuw; nieuw();
})();
