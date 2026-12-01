// Kakuro groot: Tien bij tien met meercijferige sommen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 10;
  var zwart, oplossing, bord, acros, downs, klaar = false, begintijd = 0, zetten = 0, gekozen = -1;
  var melding = document.createElement("p"); melding.className = "klad";
  melding.textContent = "Vul elk wit vakje zó dat elke rij en kolom de som haalt.";
  var rooster = document.createElement("div"); rooster.className = "grid";
  var knoppen = document.createElement("div"); knoppen.className = "grid";
  vlak.appendChild(melding); vlak.appendChild(rooster); vlak.appendChild(knoppen);
  function idx(r, c) { return r * N + c; }
  function zwartVak(r, c) { return r < 0 || c < 0 || r >= N || c >= N || zwart[r][c]; }

  function maak() {
    var r, c, s, c2;
    zwart = [];
    for (r = 0; r < N; r++) { zwart.push([]); for (c = 0; c < N; c++) zwart[r][c] = r === 0 && c === 0 ? true : Math.random() < 0.3; }
    for (var pas = 0; pas < 6; pas++) {
      for (r = 0; r < N; r++) for (c = 0; c < N; c++) {
        if (zwart[r][c]) continue;
        var hl = 1; while (!zwartVak(r, c - hl)) hl++; while (!zwartVak(r, c + hl)) hl++;
        var vl = 1; while (!zwartVak(r - vl, c)) vl++; while (!zwartVak(r + vl, c)) vl++;
        if (hl < 2 && vl < 2) zwart[r][c] = true;
      }
    }
    var ok = false;
    for (var poging = 0; poging < 80 && !ok; poging++) {
      oplossing = [];
      for (r = 0; r < N; r++) { oplossing.push([]); for (c = 0; c < N; c++) oplossing[r][c] = zwart[r][c] ? 0 : 1 + Math.floor(Math.random() * 9); }
      ok = geldig();
    }
    acros = []; downs = [];
    for (r = 0; r < N; r++) { acros.push([]); downs.push([]); for (c = 0; c < N; c++) { acros[r].push(null); downs[r].push(null); } }
    for (r = 0; r < N; r++) { c = 0; while (c < N) {
      if (zwart[r][c]) { c++; continue; }
      s = c; var som = 0; while (c < N && !zwart[r][c]) { som += oplossing[r][c]; c++; }
      if (c - s >= 2) acros[r][s] = { som: som };
    } }
    for (c2 = 0; c2 < N; c2++) { var rr = 0; while (rr < N) {
      if (zwart[rr][c2]) { rr++; continue; }
      var ss = rr; var som2 = 0; while (rr < N && !zwart[rr][c2]) { som2 += oplossing[rr][c2]; rr++; }
      if (rr - ss >= 2) downs[ss][c2] = { som: som2 };
    } }
  }

  function geldig() {
    var r, c;
    for (r = 0; r < N; r++) { c = 0; while (c < N) { if (zwart[r][c]) { c++; continue; } var g = {}; while (c < N && !zwart[r][c]) { if (g[oplossing[r][c]]) return false; g[oplossing[r][c]] = 1; c++; } } }
    for (c = 0; c < N; c++) { var rr = 0; while (rr < N) { if (zwart[rr][c]) { rr++; continue; } var g2 = {}; while (rr < N && !zwart[rr][c]) { if (g2[oplossing[rr][c]]) return false; g2[oplossing[rr][c]] = 1; rr++; } } }
    return true;
  }

  function teken() {
    rooster.innerHTML = "";
    var m = N <= 6 ? 52 : 40;
    rooster.style.gridTemplateColumns = "repeat(" + N + ", " + m + "px)";
    rooster.style.gap = "2px";
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      var cel = document.createElement("button"); cel.type = "button"; cel.className = "knopje";
      if (zwart[r][c]) { cel.style.cssText = "width:" + m + "px;height:" + m + "px;border-radius:3px;background:#22314d;"; rooster.appendChild(cel); continue; }
      var clue = "";
      if (acros[r][c]) clue += acros[r][c].som;
      if (downs[r][c]) clue += (clue ? "\\" : "\\") + downs[r][c].som;
      var waarde = bord[r][c];
      cel.style.cssText = "width:" + m + "px;height:" + m + "px;padding:2px;border-radius:3px;position:relative;background:#ffffff;font-size:1.05rem;";
      if (idx(r, c) === gekozen) cel.style.outline = "3px solid #2f6df6";
      cel.innerHTML = "<span style='position:absolute;top:1px;left:2px;font-size:0.55rem;color:#5a6b88;'>" + clue + "</span>" +
        (waarde > 0 ? "<span style='display:block;text-align:center;'>" + waarde + "</span>" : "");
      (function (rr, cc) { cel.addEventListener("click", function () { kies(rr, cc); }); })(r, c);
      rooster.appendChild(cel);
    }
  }

  function kies(r, c) {
    if (klaar || zwart[r][c]) return;
    gekozen = idx(r, c);
    var info = "Doel: ";
    if (acros[r][c]) info += "rij " + acros[r][c].som + " ";
    if (downs[r][c]) info += "kolom " + downs[r][c].som;
    melding.textContent = info;
    teken();
  }

  function vul(w) {
    if (klaar || gekozen < 0) return;
    var r = Math.floor(gekozen / N), c = gekozen % N;
    if (zwart[r][c]) return;
    zetten++;
    bord[r][c] = bord[r][c] === w ? 0 : w;
    teken(); tel();
  }

  function tel() {
    var goed = 0, wit = 0;
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) if (!zwart[r][c]) { wit++; if (bord[r][c] === oplossing[r][c]) goed++; }
    Speelhal.bezig(goed);
    if (goed === wit) { klaar = true; Speelhal.klaar({ score: Math.round((Date.now() - begintijd) / 1000), tijdMs: Date.now() - begintijd, zetten: zetten, gewonnen: true, detail: "Alle sommen kloppen" }); }
  }

  function nieuw() {
    maak();
    bord = [];
    for (var r = 0; r < N; r++) { bord.push([]); for (var c = 0; c < N; c++) bord[r][c] = 0; }
    klaar = false; zetten = 0; gekozen = -1; begintijd = Date.now();
    knoppen.innerHTML = "";
    for (var w = 1; w <= 9; w++) (function (d) {
      var k = document.createElement("button"); k.type = "button"; k.className = "knopje klein"; k.textContent = d;
      k.addEventListener("click", function () { vul(d); }); knoppen.appendChild(k);
    })(w);
    Speelhal.bezig(0);
    teken();
  }

  document.addEventListener("keydown", function (e) { if (e.key >= "1" && e.key <= "9") vul(parseInt(e.key, 10)); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
