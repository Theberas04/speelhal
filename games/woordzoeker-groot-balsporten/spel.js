// Woordzoeker groot: zoek de woorden in een groot rooster.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ALLE = ["VOETBAL", "BASKETBAL", "TENNIS", "HOCKEY", "HANDBAL", "VOLLEYBAL", "RUGBY", "GOLF", "PINGPONG", "BADMINTON", "KORFBAL", "KEEPER", "DOELPUNT", "BAL", "TIKKERTJE", "STUITEN", "TRAINER", "SCHEIDSRECHTER"];
  var WOORDEN = ALLE.slice();
  var GEHEIM = "";
  var N = 18;
  var rooster, plekken, gevonden, klaar = false, begin = 0, start = null, pogingen = 0;

  var woordrij = document.createElement("p");
  woordrij.className = "klein";
  woordrij.style.cssText = "text-align:center;text-transform:uppercase;letter-spacing:0.05em;";
  vlak.appendChild(woordrij);
  var geheimrij = document.createElement("p");
  geheimrij.style.cssText = "text-align:center;font-weight:700;font-size:1.2rem;letter-spacing:0.4em;margin:0;";
  vlak.appendChild(geheimrij);
  var bord = document.createElement("div");
  bord.className = "grid";
  bord.style.cssText = "grid-template-columns:repeat(" + N + ", 32px);gap:3px;justify-content:center;margin-top:10px;";
  vlak.appendChild(bord);
  var voet = document.createElement("p");
  voet.className = "klein"; voet.style.textAlign = "center";
  vlak.appendChild(voet);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  function maakRooster() {
    var g = [], i, j;
    for (i = 0; i < N; i++) g.push(new Array(N).fill(""));
    plekken = {};
    var dirs = [[0, 1], [1, 0]];
    var bruikbaar = [];
    WOORDEN.forEach(function (w) {
      var geplaatst = false, poging = 0;
      while (!geplaatst && poging++ < 400) {
        var d = dirs[Math.floor(Math.random() * dirs.length)];
        var r = Math.floor(Math.random() * N), c = Math.floor(Math.random() * N);
        if (r + d[0] * (w.length - 1) >= N || c + d[1] * (w.length - 1) >= N) continue;
        var past = true;
        for (var k = 0; k < w.length; k++) { var ch = g[r + d[0] * k][c + d[1] * k]; if (ch && ch !== w[k]) { past = false; break; } }
        if (!past) continue;
        for (var m = 0; m < w.length; m++) { g[r + d[0] * m][c + d[1] * m] = w[m]; }
        geplaatst = true;
      }
      if (geplaatst) {
        bruikbaar.push(w);
        plekken[w] = [];
        var d2 = null, r2 = 0, c2 = 0;
        // vind terug waar het geplaatst is door het rooster te scannen
        for (var rr = 0; rr < N && !d2; rr++) for (var cc = 0; cc < N; cc++) {
          if (g[rr][cc] !== w[0]) continue;
          if (cc + w.length - 1 < N && rijGelijk(g, rr, cc, 0, 1, w)) { d2 = [0, 1]; r2 = rr; c2 = cc; break; }
          if (rr + w.length - 1 < N && rijGelijk(g, rr, cc, 1, 0, w)) { d2 = [1, 0]; r2 = rr; c2 = cc; break; }
        }
        if (d2) { for (var mm = 0; mm < w.length; mm++) plekken[w].push([r2 + d2[0] * mm, c2 + d2[1] * mm]); }
      }
    });
    for (i = 0; i < N; i++) for (j = 0; j < N; j++) if (!g[i][j]) g[i][j] = LETTERS[Math.floor(Math.random() * 26)];
    return { g: g, bruikbaar: bruikbaar };
  }

  function rijGelijk(g, r, c, dr, dc, w) {
    for (var k = 0; k < w.length; k++) if (g[r + dr * k][c + dc * k] !== w[k]) return false;
    return true;
  }

  function nieuw() {
    klaar = false; gevonden = []; begin = Date.now(); start = null; pogingen = 0;
    WOORDEN = ALLE.slice();
    var uit = maakRooster();
    rooster = uit.g;
    WOORDEN = uit.bruikbaar;
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    woordrij.textContent = WOORDEN.map(function (w) { return gevonden.indexOf(w) >= 0 ? "\u2716" + w : w; }).join("   ");
    geheimrij.textContent = GEHEIM ? GEHEIM.split("").map(function (ch, i) { return gevonden.length > i ? ch : "_"; }).join("") : "";
    bord.innerHTML = "";
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      var b = document.createElement("button");
      b.type = "button";
      var gev = gevonden.some(function (w) { return plekken[w] && plekken[w].some(function (p) { return p[0] === r && p[1] === c; }); });
      b.style.cssText = "width:32px;height:32px;font-weight:700;border-radius:6px;font-size:1rem;padding:0;" +
        (gev ? "background:#bbf7d0;color:#166534;" : (start && start[0] === r && start[1] === c ? "background:#c7d2fe;" : "background:#eef1f9;"));
      b.textContent = rooster[r][c];
      (function (rr, cc) { b.addEventListener("click", function () { klik(rr, cc); }); })(r, c);
      bord.appendChild(b);
    }
    voet.textContent = "Gevonden: " + gevonden.length + " / " + WOORDEN.length;
  }

  function klik(r, c) {
    if (klaar) return;
    if (!start) { start = [r, c]; teken(); return; }
    var r1 = start[0], c1 = start[1];
    start = null;
    if (r !== r1 && c !== c1) { teken(); return; }
    pogingen++;
    var dr = r === r1 ? 0 : (r > r1 ? 1 : -1);
    var dc = c === c1 ? 0 : (c > c1 ? 1 : -1);
    var len = Math.max(Math.abs(r - r1), Math.abs(c - c1)) + 1;
    var tekst = "";
    for (var k = 0; k < len; k++) tekst += rooster[r1 + dr * k][c1 + dc * k];
    var omgekeerd = tekst.split("").reverse().join("");
    var raak = WOORDEN.find(function (w) { return (w === tekst || w === omgekeerd) && gevonden.indexOf(w) < 0; });
    if (raak) { gevonden.push(raak); Speelhal.bezig(gevonden.length * 100); }
    teken();
    if (gevonden.length === WOORDEN.length) einde();
  }

  function einde() {
    klaar = true;
    var ms = Date.now() - begin;
    Speelhal.klaar({ score: Math.max(0, 900 - Math.round(ms / 1000)), tijdMs: ms, zetten: pogingen, gewonnen: true, detail: "alle " + WOORDEN.length + " woorden gevonden" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
