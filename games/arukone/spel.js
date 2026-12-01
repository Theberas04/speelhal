// Arukone: verbind de gelijke cijfers zonder te kruisen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 6;
  var nummer, tekeningen, gedaan, actief, klaar = false, begintijd = 0, zetten = 0, aantal = 0;
  var melding = document.createElement("p"); melding.className = "klad";
  melding.textContent = "Klik een cijfer en dan hetzelfde cijfer ernaast; teken de weg stap voor stap.";
  var rooster = document.createElement("div"); rooster.className = "grid";
  vlak.appendChild(melding); vlak.appendChild(rooster);
  function idx(r, c) { return r * N + c; }
  function buren(r, c) { var u = []; if (r > 0) u.push([r - 1, c]); if (r < N - 1) u.push([r + 1, c]); if (c > 0) u.push([r, c - 1]); if (c < N - 1) u.push([r, c + 1]); return u; }

  function maak() {
    nummer = [];
    for (var r = 0; r < N; r++) { nummer.push([]); for (var c = 0; c < N; c++) nummer[r].push(0); }
    aantal = 0;
    for (var p = 1; p <= 3; p++) {
      var gevonden = false;
      for (var poging = 0; poging < 200 && !gevonden; poging++) {
        var vrij = [];
        for (var r2 = 0; r2 < N; r2++) for (var c2 = 0; c2 < N; c2++) if (nummer[r2][c2] === 0) vrij.push([r2, c2]);
        if (vrij.length < 4) break;
        var a = vrij[Math.floor(Math.random() * vrij.length)];
        var padje = [a], stappen = 0, gebruikt = {}; gebruikt[idx(a[0], a[1])] = true;
        while (stappen < 8) {
          stappen++;
          var b = buren(padje[padje.length - 1][0], padje[padje.length - 1][1]);
          var opties = [];
          b.forEach(function (x) { if (nummer[x[0]][x[1]] === 0 && !gebruikt[idx(x[0], x[1])]) opties.push(x); });
          if (!opties.length) break;
          var k = opties[Math.floor(Math.random() * opties.length)];
          padje.push(k); gebruikt[idx(k[0], k[1])] = true;
          if (padje.length >= 2 && Math.random() < 0.5) break;
        }
        if (padje.length >= 2) {
          var eind = padje[padje.length - 1];
          padje.forEach(function (x) { nummer[x[0]][x[1]] = p; });
          gevonden = true; aantal++;
        }
      }
      if (!gevonden) break;
    }
  }

  function teken() {
    rooster.innerHTML = "";
    var m = 50;
    rooster.style.gridTemplateColumns = "repeat(" + N + ", " + m + "px)";
    rooster.style.gap = "2px";
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      var cel = document.createElement("button"); cel.type = "button"; cel.className = "knopje";
      var bg = "#ffffff", tekst = "";
      if (nummer[r][c] > 0) { bg = "#d6e8ff"; tekst = nummer[r][c]; }
      for (var p = 0; p < tekeningen.length; p++) {
        for (var i = 0; i < tekeningen[p].length; i++) {
          var celp = tekeningen[p][i];
          if (celp[0] === r && celp[1] === c) { bg = gedaan[p] ? "#cdeecb" : "#ffe6a3"; if (nummer[r][c] === 0) tekst = "•"; }
        }
      }
      cel.style.cssText = "width:" + m + "px;height:" + m + "px;padding:0;font-size:1.1rem;background:" + bg + ";";
      cel.textContent = tekst;
      (function (rr, cc) { cel.addEventListener("click", function () { klik(rr, cc); }); })(r, c);
      rooster.appendChild(cel);
    }
  }

  function klik(r, c) {
    if (klaar) return;
    if (nummer[r][c] > 0) {
      var p = nummer[r][c] - 1;
      if (gedaan[p]) return;
      if (actief !== null && actief !== p) { tekeningen[actief] = []; }
      actief = p; tekeningen[p] = [[r, c]];
      teken(); return;
    }
    if (actief === null) return;
    var padp = tekeningen[actief];
    var laatste = padp[padp.length - 1];
    if (padp.length >= 2 && r === padp[padp.length - 2][0] && c === padp[padp.length - 2][1]) { padp.pop(); teken(); return; }
    if (Math.abs(r - laatste[0]) + Math.abs(c - laatste[1]) !== 1) return;
    for (var p2 = 0; p2 < tekeningen.length; p2++) {
      if (p2 === actief) continue;
      for (var i = 0; i < tekeningen[p2].length; i++) if (tekeningen[p2][i][0] === r && tekeningen[p2][i][1] === c) return;
    }
    zetten++;
    padp.push([r, c]);
    var eindpunt = nummer[r][c] > 0;
    if (eindpunt && nummer[r][c] - 1 === actief) {
      gedaan[actief] = true; actief = null;
    } else if (eindpunt) {
      padp.pop();
    }
    Speelhal.bezig(gedaan.filter(function (g) { return g; }).length);
    teken();
    var alles = true;
    for (var q = 0; q < aantal; q++) if (!gedaan[q]) alles = false;
    if (alles && aantal > 0) { klaar = true; Speelhal.klaar({ score: Math.round((Date.now() - begintijd) / 1000), tijdMs: Date.now() - begintijd, zetten: zetten, gewonnen: true, detail: "Alle verbindingen liggen er" }); }
  }

  function nieuw() {
    maak();
    tekeningen = []; gedaan = [];
    for (var p = 0; p < aantal; p++) { tekeningen.push([]); gedaan.push(false); }
    actief = null; klaar = false; zetten = 0; begintijd = Date.now();
    melding.textContent = "Verbind de " + aantal + " gelijke cijfers zonder elkaars weg te kruisen.";
    Speelhal.bezig(0); teken();
  }
  window.spelOpnieuw = nieuw; nieuw();
})();
