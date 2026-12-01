// Fillomino: vul het bord met gebieden van dezelfde grootte.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 8;
  var oplossing, gegeven, bord, klaar = false, begintijd = 0, zetten = 0, gekozen = -1;
  var melding = document.createElement("p"); melding.className = "klad";
  melding.textContent = "Vul elk vakje zó dat elk gebied evenveel vakjes heeft als het getal erin.";
  var rooster = document.createElement("div"); rooster.className = "grid";
  var knoppen = document.createElement("div"); knoppen.className = "grid";
  vlak.appendChild(melding); vlak.appendChild(rooster); vlak.appendChild(knoppen);
  function idx(r, c) { return r * N + c; }
  function buren(r, c) { var u = []; if (r > 0) u.push([r - 1, c]); if (r < N - 1) u.push([r + 1, c]); if (c > 0) u.push([r, c - 1]); if (c < N - 1) u.push([r, c + 1]); return u; }

  function maak() {
    oplossing = [];
    for (var r = 0; r < N; r++) { oplossing.push([]); for (var c = 0; c < N; c++) oplossing[r].push(0); }
    var regio = 0;
    for (var r2 = 0; r2 < N; r2++) for (var c2 = 0; c2 < N; c2++) {
      if (oplossing[r2][c2] !== 0) continue;
      regio++;
      var doel = 1 + Math.floor(Math.random() * 5);
      var cellen = [[r2, c2]]; oplossing[r2][c2] = regio;
      var stap = 0;
      while (cellen.length < doel && stap < 60) {
        stap++;
        var opties = [];
        cellen.forEach(function (cel) { buren(cel[0], cel[1]).forEach(function (b) { if (oplossing[b[0]][b[1]] === 0 && opties.indexOf(b) < 0) opties.push(b); }); });
        if (!opties.length) break;
        var k = opties[Math.floor(Math.random() * opties.length)];
        oplossing[k[0]][k[1]] = regio; cellen.push(k);
      }
      cellen.forEach(function (cel) { oplossing[cel[0]][cel[1]] = cellen.length; });
    }
  }

  function teken() {
    rooster.innerHTML = "";
    var m = 42;
    rooster.style.gridTemplateColumns = "repeat(" + N + ", " + m + "px)";
    rooster.style.gap = "2px";
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      var cel = document.createElement("button"); cel.type = "button"; cel.className = "knopje";
      cel.style.cssText = "width:" + m + "px;height:" + m + "px;padding:0;font-size:1.05rem;background:" + (gegeven[r][c] ? "#dfe7f5" : bord[r][c] > 0 ? "#eefaf0" : "#ffffff") + ";";
      if (idx(r, c) === gekozen) cel.style.outline = "3px solid #2f6df6";
      cel.textContent = bord[r][c] > 0 ? bord[r][c] : "";
      (function (rr, cc) { cel.addEventListener("click", function () { kies(rr, cc); }); })(r, c);
      rooster.appendChild(cel);
    }
  }

  function kies(r, c) { if (klaar || gegeven[r][c]) return; gekozen = idx(r, c); teken(); }
  function vul(w) { if (klaar || gekozen < 0) return; var r = Math.floor(gekozen / N), c = gekozen % N; if (gegeven[r][c]) return; zetten++; bord[r][c] = bord[r][c] === w ? 0 : w; teken(); tel(); }
  function tel() {
    var goed = 0;
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) if (bord[r][c] === oplossing[r][c]) goed++;
    Speelhal.bezig(goed);
    if (goed === N * N) { klaar = true; Speelhal.klaar({ score: Math.round((Date.now() - begintijd) / 1000), tijdMs: Date.now() - begintijd, zetten: zetten, gewonnen: true, detail: "Alle gebieden kloppen" }); }
  }

  function nieuw() {
    maak();
    gegeven = []; bord = [];
    for (var r = 0; r < N; r++) { gegeven.push([]); bord.push([]); for (var c = 0; c < N; c++) { var vast = Math.random() < 0.3; gegeven[r].push(vast); bord[r].push(vast ? oplossing[r][c] : 0); } }
    klaar = false; zetten = 0; gekozen = -1; begintijd = Date.now();
    knoppen.innerHTML = "";
    for (var w = 1; w <= 5; w++) (function (d) {
      var k = document.createElement("button"); k.type = "button"; k.className = "knopje klein"; k.textContent = d;
      k.addEventListener("click", function () { vul(d); }); knoppen.appendChild(k);
    })(w);
    Speelhal.bezig(0); teken();
  }
  document.addEventListener("keydown", function (e) { var n = parseInt(e.key, 10); if (n >= 1 && n <= 5) vul(n); });
  window.spelOpnieuw = nieuw; nieuw();
})();
