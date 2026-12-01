// KenKen: Sudoku met rekensommen in elk hokje.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 4;
  var oplossing, bord, cages, toewijzing, klaar = false, begintijd = 0, zetten = 0, gekozen = -1;
  var melding = document.createElement("p"); melding.className = "klad";
  melding.textContent = "Elke rij en kolom krijgt elk cijfer één keer; de hokjes moeten de som halen.";
  var rooster = document.createElement("div"); rooster.className = "grid";
  var knoppen = document.createElement("div"); knoppen.className = "grid";
  vlak.appendChild(melding); vlak.appendChild(rooster); vlak.appendChild(knoppen);
  function idx(r, c) { return r * N + c; }
  function buren(i) { var r = Math.floor(i / N), c = i % N, u = []; if (r > 0) u.push(i - N); if (r < N - 1) u.push(i + N); if (c > 0) u.push(i - 1); if (c < N - 1) u.push(i + 1); return u; }

  function maak() {
    oplossing = [];
    for (var r = 0; r < N; r++) { oplossing.push([]); for (var c = 0; c < N; c++) oplossing[r][c] = (r + c) % N + 1; }
    var volgorde = []; for (var i = 0; i < N * N; i++) volgorde.push(i);
    for (var a = volgorde.length - 1; a > 0; a--) { var b = Math.floor(Math.random() * (a + 1)); var t = volgorde[a]; volgorde[a] = volgorde[b]; volgorde[b] = t; }
    cages = []; toewijzing = []; for (var z = 0; z < N * N; z++) toewijzing.push(-1);
    for (var k = 0; k < volgorde.length; k++) {
      var start = volgorde[k];
      if (toewijzing[start] >= 0) continue;
      var id = cages.length, doel = 2 + Math.floor(Math.random() * 2);
      if (Math.random() < 0.15) doel = 4;
      var cellen = [start]; toewijzing[start] = id;
      var stap = 0;
      while (cellen.length < doel && stap < 30) {
        stap++;
        var opties = [];
        cellen.forEach(function (x) { buren(x).forEach(function (y) { if (toewijzing[y] < 0 && opties.indexOf(y) < 0) opties.push(y); }); });
        if (!opties.length) break;
        var keuze = opties[Math.floor(Math.random() * opties.length)];
        toewijzing[keuze] = id; cellen.push(keuze);
      }
      cages.push({ cellen: cellen });
    }
    cages.forEach(function (cage) {
      var w = cage.cellen.map(function (x) { return oplossing[Math.floor(x / N)][x % N]; });
      cage.anker = Math.min.apply(null, cage.cellen);
      if (w.length === 1) { cage.op = ""; cage.doel = w[0]; return; }
      var ops = ["+", "x"]; if (w.length === 2) ops.push("-", "/");
      var op = ops[Math.floor(Math.random() * ops.length)];
      if (op === "+") { cage.op = "+"; cage.doel = w.reduce(function (a, b) { return a + b; }, 0); }
      else if (op === "x") { cage.op = "×"; cage.doel = w.reduce(function (a, b) { return a * b; }, 1); }
      else if (op === "-") { cage.op = "−"; cage.doel = Math.abs(w[0] - w[1]); }
      else { var g = Math.max(w[0], w[1]), kl = Math.min(w[0], w[1]); if (kl === 0 || g % kl !== 0) { cage.op = "+"; cage.doel = w[0] + w[1]; } else { cage.op = "÷"; cage.doel = g / kl; } }
    });
  }

  function teken() {
    rooster.innerHTML = "";
    var m = N <= 5 ? 66 : 56;
    rooster.style.gridTemplateColumns = "repeat(" + N + ", " + m + "px)";
    rooster.style.gap = "0";
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      var i = idx(r, c), id = toewijzing[i];
      var cel = document.createElement("button"); cel.type = "button"; cel.className = "knopje";
      cel.style.cssText = "width:" + m + "px;height:" + m + "px;padding:2px;position:relative;background:#ffffff;border-radius:0;font-size:1.2rem;";
      if (r === 0 || toewijzing[idx(r - 1, c)] !== id) cel.style.borderTop = "2px solid #8fa2c4";
      if (c === 0 || toewijzing[idx(r, c - 1)] !== id) cel.style.borderLeft = "2px solid #8fa2c4";
      if (r === N - 1 || toewijzing[idx(r + 1, c)] !== id) cel.style.borderBottom = "2px solid #8fa2c4";
      if (c === N - 1 || toewijzing[idx(r, c + 1)] !== id) cel.style.borderRight = "2px solid #8fa2c4";
      var cage = cages[id], clue = cage.anker === i ? cage.doel + cage.op : "";
      var waarde = bord[r][c];
      if (i === gekozen) cel.style.outline = "3px solid #2f6df6";
      cel.innerHTML = "<span style='position:absolute;top:1px;left:2px;font-size:0.6rem;color:#5a6b88;'>" + clue + "</span>" +
        (waarde > 0 ? "<span style='display:block;text-align:center;'>" + waarde + "</span>" : "");
      (function (ii) { cel.addEventListener("click", function () { kies(ii); }); })(i);
      rooster.appendChild(cel);
    }
  }

  function kies(i) {
    if (klaar) return;
    gekozen = i;
    var cage = cages[toewijzing[i]];
    melding.textContent = "Dit hokje hoort bij " + cage.doel + " " + cage.op + " (" + cage.cellen.length + " vakjes).";
    teken();
  }

  function vul(w) {
    if (klaar || gekozen < 0) return;
    zetten++;
    var r = Math.floor(gekozen / N), c = gekozen % N;
    bord[r][c] = bord[r][c] === w ? 0 : w;
    teken(); tel();
  }

  function tel() {
    var goed = 0;
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) if (bord[r][c] === oplossing[r][c]) goed++;
    Speelhal.bezig(goed);
    if (goed === N * N) { klaar = true; Speelhal.klaar({ score: Math.round((Date.now() - begintijd) / 1000), tijdMs: Date.now() - begintijd, zetten: zetten, gewonnen: true, detail: "Alles klopt" }); }
  }

  function nieuw() {
    maak();
    bord = [];
    for (var r = 0; r < N; r++) { bord.push([]); for (var c = 0; c < N; c++) bord[r][c] = 0; }
    klaar = false; zetten = 0; gekozen = -1; begintijd = Date.now();
    knoppen.innerHTML = "";
    for (var w = 1; w <= N; w++) (function (d) {
      var k = document.createElement("button"); k.type = "button"; k.className = "knopje klein"; k.textContent = d;
      k.addEventListener("click", function () { vul(d); }); knoppen.appendChild(k);
    })(w);
    Speelhal.bezig(0);
    teken();
  }

  document.addEventListener("keydown", function (e) { var n = parseInt(e.key, 10); if (n >= 1 && n <= N) vul(n); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
