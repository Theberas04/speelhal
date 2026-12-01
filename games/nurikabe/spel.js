// Nurikabe: maak eilanden in een zee van vakjes.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 7;
  var oplossing, nummer, bord, klaar = false, begintijd = 0, zetten = 0;
  var melding = document.createElement("p"); melding.className = "klad";
  melding.textContent = "Klik: leeg -> land -> water. Elk getal is een eiland van precies die grootte.";
  var rooster = document.createElement("div"); rooster.className = "grid";
  vlak.appendChild(melding); vlak.appendChild(rooster);
  function buren(r, c) { var u = []; if (r > 0) u.push([r - 1, c]); if (r < N - 1) u.push([r + 1, c]); if (c > 0) u.push([r, c - 1]); if (c < N - 1) u.push([r, c + 1]); return u; }

  function maak() {
    oplossing = []; nummer = [];
    for (var r = 0; r < N; r++) { oplossing.push([]); nummer.push([]); for (var c = 0; c < N; c++) { oplossing[r].push(0); nummer[r].push(0); } }
    var aantal = 4 + Math.floor(Math.random() * 3);
    for (var e = 1; e <= aantal; e++) {
      var vrij = [];
      for (var r2 = 0; r2 < N; r2++) for (var c2 = 0; c2 < N; c2++) if (oplossing[r2][c2] === 0) vrij.push([r2, c2]);
      if (!vrij.length) break;
      var zaad = vrij[Math.floor(Math.random() * vrij.length)];
      var doel = 1 + Math.floor(Math.random() * 5);
      var eiland = [zaad]; oplossing[zaad[0]][zaad[1]] = e;
      var stap = 0;
      while (eiland.length < doel && stap < 50) {
        stap++;
        var opties = [];
        eiland.forEach(function (cel) { buren(cel[0], cel[1]).forEach(function (b) { if (oplossing[b[0]][b[1]] === 0 && opties.indexOf(b) < 0) opties.push(b); }); });
        if (!opties.length) break;
        var k = opties[Math.floor(Math.random() * opties.length)];
        oplossing[k[0]][k[1]] = e; eiland.push(k);
      }
      var nc = eiland[Math.floor(Math.random() * eiland.length)];
      nummer[nc[0]][nc[1]] = eiland.length;
    }
  }

  function teken() {
    rooster.innerHTML = "";
    var m = 46;
    rooster.style.gridTemplateColumns = "repeat(" + N + ", " + m + "px)";
    rooster.style.gap = "2px";
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      var cel = document.createElement("button"); cel.type = "button"; cel.className = "knopje";
      var bg = bord[r][c] === 1 ? "#cdeecb" : bord[r][c] === 2 ? "#bfe0ff" : "#ffffff";
      if (nummer[r][c] > 0) bg = "#ffe6a3";
      cel.style.cssText = "width:" + m + "px;height:" + m + "px;padding:0;font-size:1.15rem;background:" + bg + ";";
      cel.textContent = nummer[r][c] > 0 ? nummer[r][c] : "";
      (function (rr, cc) { cel.addEventListener("click", function () { klik(rr, cc); }); })(r, c);
      rooster.appendChild(cel);
    }
  }

  function klik(r, c) { if (klaar || nummer[r][c] > 0) return; zetten++; bord[r][c] = (bord[r][c] + 1) % 3; teken(); tel(); }

  function tel() {
    var goed = 0;
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) { var moet = oplossing[r][c] > 0 ? 1 : 2; if (bord[r][c] === moet) goed++; }
    Speelhal.bezig(goed);
    if (goed === N * N) { klaar = true; Speelhal.klaar({ score: Math.round((Date.now() - begintijd) / 1000), tijdMs: Date.now() - begintijd, zetten: zetten, gewonnen: true, detail: "Alle eilanden kloppen" }); }
  }

  function nieuw() {
    maak(); bord = [];
    for (var r = 0; r < N; r++) { bord.push([]); for (var c = 0; c < N; c++) bord[r].push(0); }
    klaar = false; zetten = 0; begintijd = Date.now();
    Speelhal.bezig(0); teken();
  }
  window.spelOpnieuw = nieuw; nieuw();
})();
