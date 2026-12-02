// Sudoku X voor gevorderden: Sudoku 9 bij 9 waarbij beide diagonalen meetellen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 9, R = 3, C = 3;
  var SOORT = "cijfers";              // cijfers, letters, symbolen, hex
  var EXTRA = "diag2";              // geen, hint, diag1, diag2
  var SYMBOLEN = ["\u25cf", "\u25a0", "\u25b2", "\u25c6", "\u2605", "\u273f", "\u271a", "\u25bc", "\u2b1f"];
  var oplossing, bord, gegeven, gekozen = -1, klaar = false, begintijd = 0, hints = 0;

  var melding = document.createElement("p");
  melding.className = "klad";
  melding.textContent = "Kies een vakje en vul een waarde.";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  var toetsenrij = document.createElement("div");
  toetsenrij.className = "grid";
  vlak.appendChild(melding);
  vlak.appendChild(rooster);
  vlak.appendChild(toetsenrij);

  function toon(waarde) {
    if (SOORT === "letters") return "ABCDEFGHIJKLMNOPQRSTU".charAt(waarde);
    if (SOORT === "hex") return "0123456789ABCDEF".charAt(waarde);
    if (SOORT === "symbolen") return SYMBOLEN[waarde % SYMBOLEN.length];
    return String(waarde + 1);
  }

  // Oplossing volgens de vaste verschuivingsbouw (werkt voor elk blok R bij C met R*C = N).
  function bouwVast() {
    var i, j, b, s, t, hulp, v, o = [];
    for (i = 0; i < N; i++) { o.push([]); for (j = 0; j < N; j++) o[i].push((C * (i % R) + Math.floor(i / R) + j) % N); }
    for (b = 0; b + R <= N; b += R) for (i = b; i < b + R; i++) { t = b + Math.floor(Math.random() * R); hulp = o[i]; o[i] = o[t]; o[t] = hulp; }
    for (s = 0; s + C <= N; s += C) for (j = s; j < s + C; j++) {
      t = s + Math.floor(Math.random() * C);
      for (i = 0; i < N; i++) { v = o[i][j]; o[i][j] = o[i][t]; o[i][t] = v; }
    }
    return o;
  }

  // Oplossing met de diagonaal-eis erbij, via terugzoeken met een stappenbudget.
  function bouwMetDiagonaal() {
    var g = [], i, j, stappen = 0, BUDGET = 400000;
    for (i = 0; i < N; i++) { g.push([]); for (j = 0; j < N; j++) g[i].push(-1); }
    function kan(r, k, v) {
      var q, bi, bj, a, b;
      for (q = 0; q < N; q++) { if (g[r][q] === v || g[q][k] === v) return false; }
      bi = Math.floor(r / R) * R; bj = Math.floor(k / C) * C;
      for (a = 0; a < R; a++) for (b = 0; b < C; b++) if (g[bi + a][bj + b] === v) return false;
      if (r === k) for (q = 0; q < N; q++) if (g[q][q] === v) return false;
      if (EXTRA === "diag2" && r + k === N - 1) for (q = 0; q < N; q++) if (g[q][N - 1 - q] === v) return false;
      return true;
    }
    function vul(p) {
      if (p === N * N) return true;
      if (stappen++ > BUDGET) return false;
      var r = Math.floor(p / N), k = p % N, orde = [], z, v, t;
      for (z = 0; z < N; z++) orde.push(z);
      for (z = orde.length - 1; z > 0; z--) { t = Math.floor(Math.random() * (z + 1)); var w = orde[z]; orde[z] = orde[t]; orde[t] = w; }
      for (z = 0; z < orde.length; z++) { v = orde[z]; if (kan(r, k, v)) { g[r][k] = v; if (vul(p + 1)) return true; g[r][k] = -1; } }
      return false;
    }
    return vul(0) ? g : null;
  }

  function extraKleur(i, j) {
    if (EXTRA === "diag1" && i === j) return "#fdf3d7";
    if (EXTRA === "diag2" && (i === j || i + j === N - 1)) return "#fdf3d7";
    return null;
  }

  function nieuw() {
    oplossing = (EXTRA === "diag1" || EXTRA === "diag2") ? bouwMetDiagonaal() : null;
    if (!oplossing) oplossing = bouwVast();
    bord = []; gegeven = []; gekozen = -1; klaar = false; hints = 0; begintijd = Date.now();
    var zeker = N <= 4 ? 0.5 : (N <= 9 ? 0.48 : 0.55);
    for (var i = 0; i < N; i++) {
      bord.push([]); gegeven.push([]);
      for (var j = 0; j < N; j++) { var vast = Math.random() < zeker; gegeven[i].push(vast); bord[i].push(vast ? oplossing[i][j] : -1); }
    }
    toetsenrij.innerHTML = "";
    for (var kw = 0; kw < N; kw++) (function (w) {
      var knop = document.createElement("button");
      knop.type = "button"; knop.className = "knopje klein";
      knop.textContent = toon(w);
      knop.addEventListener("click", function () { vul(w); });
      toetsenrij.appendChild(knop);
    })(kw);
    if (EXTRA === "hint") {
      var hk = document.createElement("button");
      hk.type = "button"; hk.className = "knopje klein"; hk.textContent = "hulpvakje";
      hk.addEventListener("click", function () { hulp(); });
      toetsenrij.appendChild(hk);
    }
    toetsenrij.style.cssText = "display:flex;flex-wrap:wrap;gap:5px;justify-content:center;max-width:420px";
    melding.textContent = EXTRA === "hint" ? "Vul de vakjes. Het hulpvakje onthult \u00e9\u00e9n vakje." : "Kies een vakje en vul een waarde.";
    Speelhal.bezig(0);
    teken();
  }

  function hulp() {
    if (klaar) return;
    var leeg = [];
    for (var i = 0; i < N; i++) for (var j = 0; j < N; j++) if (!gegeven[i][j] && bord[i][j] !== oplossing[i][j]) leeg.push(i * N + j);
    if (!leeg.length) return;
    var p = leeg[Math.floor(Math.random() * leeg.length)];
    bord[Math.floor(p / N)][p % N] = oplossing[Math.floor(p / N)][p % N];
    hints++;
    controleer();
  }

  function teken() {
    rooster.innerHTML = "";
    var M = Math.max(15, Math.min(46, Math.floor(Math.min(window.innerWidth || 360, 600) / N)));
    rooster.style.gridTemplateColumns = "repeat(" + N + ", " + M + "px)";
    rooster.style.gap = "2px";
    rooster.style.justifyContent = "center";
    for (var i = 0; i < N; i++) for (var j = 0; j < N; j++) {
      var cel = document.createElement("button");
      cel.type = "button"; cel.className = "knopje";
      var bg = gegeven[i][j] ? "#dfe7f5" : (bord[i][j] >= 0 ? "#eefaf0" : "#ffffff");
      var ex = extraKleur(i, j);
      cel.style.cssText = "width:" + M + "px;height:" + M + "px;padding:0;border-radius:4px;font-size:" + (M > 30 ? "1rem" : "0.72rem") + ";background:" + (ex || bg) + ";";
      if (i * N + j === gekozen) cel.style.outline = "3px solid #2f6df6";
      cel.textContent = bord[i][j] >= 0 ? toon(bord[i][j]) : "";
      (function (r, k) { cel.addEventListener("click", function () { kies(r, k); }); })(i, j);
      rooster.appendChild(cel);
    }
  }

  function kies(i, j) { if (klaar || gegeven[i][j]) return; gekozen = i * N + j; teken(); }

  function vul(waarde) {
    if (klaar || gekozen < 0) return;
    var i = Math.floor(gekozen / N), j = gekozen % N;
    if (gegeven[i][j]) return;
    bord[i][j] = waarde;
    controleer();
  }

  function controleer() {
    var gevuld = 0, goed = 0;
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      if (bord[r][c] >= 0) gevuld++;
      if (bord[r][c] === oplossing[r][c]) goed++;
    }
    Speelhal.bezig(goed);
    if (goed === N * N) {
      klaar = true;
      var ms = Date.now() - begintijd, sec = Math.round(ms / 1000);
      melding.textContent = "Klaar! Rooster voltooid.";
      Speelhal.klaar({ score: Math.max(10, 900 - sec - hints * 5), tijdMs: ms, zetten: gevuld + hints, gewonnen: true, detail: "in " + sec + " seconden" + (hints ? ", " + hints + " hulp" : "") });
      teken();
      return;
    }
    teken();
  }

  document.addEventListener("keydown", function (e) {
    var c = e.key;
    if (c >= "1" && c <= "9") vul(parseInt(c, 10) - 1);
    else if (c.length === 1) {
      var idx;
      if (SOORT === "letters") { idx = "ABCDEFGHIJKLMNOPQRSTU".indexOf(c.toUpperCase()); if (idx >= 0) vul(idx); }
      else if (SOORT === "hex") { idx = "0123456789ABCDEF".indexOf(c.toUpperCase()); if (idx >= 0) vul(idx); }
    }
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
