// Pijlpuzzel: volg de pijlen van start naar eindstreep, stap voor stap over buurvakjes.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 6;
  var pijl, pad, huidig, klaar = false, begintijd = 0, zetten = 0;
  var melding = document.createElement("p"); melding.className = "klad";
  melding.textContent = "Je staat op S. Kies een buurvakje waar de pijl onder je voeten naartoe wijst.";
  var rooster = document.createElement("div"); rooster.className = "grid";
  vlak.appendChild(melding); vlak.appendChild(rooster);
  function idx(r, c) { return r * N + c; }
  function teken_van(dr, dc) { return dr === -1 ? "\u2191" : dr === 1 ? "\u2193" : dc === -1 ? "\u2190" : "\u2192"; }

  function zoekPad() {
    var stappen = 0, best = null;
    function dfs(r, c, padje, bezocht) {
      if (++stappen > 4000) return false;
      if (r === N - 1 && c === N - 1) { best = padje.slice(); return true; }
      var buur = [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]];
      for (var i = buur.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = buur[i]; buur[i] = buur[j]; buur[j] = t; }
      for (var k = 0; k < buur.length; k++) {
        var nr = buur[k][0], nc = buur[k][1];
        if (nr < 0 || nc < 0 || nr >= N || nc >= N) continue;
        var sleutel = nr + "," + nc;
        if (bezocht[sleutel]) continue;
        bezocht[sleutel] = true; padje.push([nr, nc]);
        if (dfs(nr, nc, padje, bezocht)) return true;
        padje.pop(); bezocht[sleutel] = false;
      }
      return false;
    }
    var b = {}; b["0,0"] = true;
    if (dfs(0, 0, [[0, 0]], b)) return best;
    return null;
  }

  function slangPad() {
    var p = [];
    for (var r = 0; r < N; r++) {
      if (r % 2 === 0) for (var c = 0; c < N; c++) p.push([r, c]);
      else for (var c2 = N - 1; c2 >= 0; c2--) p.push([r, c2]);
    }
    return p;
  }

  function maak() {
    pad = zoekPad() || slangPad();
    pijl = [];
    for (var r = 0; r < N; r++) { pijl.push([]); for (var c = 0; c < N; c++) pijl[r][c] = Math.floor(Math.random() * 4); }
    for (var i = 0; i < pad.length - 1; i++) {
      var a = pad[i], b2 = pad[i + 1];
      var dr = b2[0] - a[0], dc = b2[1] - a[1];
      pijl[a[0]][a[1]] = dr === -1 ? 0 : dr === 1 ? 1 : dc === -1 ? 2 : 3;
    }
  }

  function teken() {
    rooster.innerHTML = "";
    var m = 54;
    rooster.style.gridTemplateColumns = "repeat(" + N + ", " + m + "px)";
    rooster.style.gap = "3px";
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      var cel = document.createElement("button"); cel.type = "button"; cel.className = "knopje";
      var bg = "#ffffff";
      if (r === 0 && c === 0) bg = "#d6e8ff";
      if (r === N - 1 && c === N - 1) bg = "#ffe6a3";
      if (huidig && huidig[0] === r && huidig[1] === c) bg = "#b8f0c0";
      cel.style.cssText = "width:" + m + "px;height:" + m + "px;padding:0;font-size:1.4rem;background:" + bg + ";";
      cel.textContent = teken_van(pijl[r][c] === 0 ? -1 : pijl[r][c] === 1 ? 1 : 0, pijl[r][c] === 2 ? -1 : pijl[r][c] === 3 ? 1 : 0);
      if (r === 0 && c === 0) cel.textContent = "S";
      if (r === N - 1 && c === N - 1) cel.textContent = "F";
      (function (rr, cc, richting) { cel.addEventListener("click", function () { klik(rr, cc, richting); }); })(r, c, pijl[r][c]);
      rooster.appendChild(cel);
    }
  }

  function klik(r, c, richting) {
    if (klaar) return;
    if (!huidig) { if (r === 0 && c === 0) { huidig = [0, 0]; teken(); } return; }
    var dr = r - huidig[0], dc = c - huidig[1];
    if (Math.abs(dr) + Math.abs(dc) !== 1) return;
    var huidigeRichting = pijl[huidig[0]][huidig[1]];
    var gewenst = dr === -1 ? 0 : dr === 1 ? 1 : dc === -1 ? 2 : 3;
    if (huidigeRichting !== gewenst) { melding.textContent = "Die pijl wijst een andere kant op. Kies het vakje waar de pijl naartoe wijst."; return; }
    zetten++;
    huidig = [r, c];
    Speelhal.bezig(zetten);
    teken();
    if (r === N - 1 && c === N - 1) { klaar = true; Speelhal.klaar({ score: zetten, tijdMs: Date.now() - begintijd, zetten: zetten, gewonnen: true, detail: "Eindstreep bereikt" }); }
  }

  function nieuw() { maak(); huidig = null; klaar = false; zetten = 0; begintijd = Date.now(); Speelhal.bezig(0); teken(); }
  window.spelOpnieuw = nieuw; nieuw();
})();
