// Sudoku tegen de klok: Tien minuten voor een hele sudoku.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 9, R = 3, C = 3, LETTERS = false;
  var oplossing, bord, gegeven, gekozen = -1, klaar = false, begintijd = 0;
  var zaad = 0, rand;
  if (zaad) {
    rand = function () { zaad = (zaad * 1103515245 + 12345) & 0x7fffffff; return zaad / 0x7fffffff; };
    for (var w = 0; w < 8; w++) rand();
  } else {
    rand = Math.random;
  }
  var melding = document.createElement("p");
  melding.className = "klad";
  melding.textContent = "Kies een vakje en vul een cijfer.";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  var toetsenrij = document.createElement("div");
  toetsenrij.className = "grid";
  vlak.appendChild(melding);
  vlak.appendChild(rooster);
  vlak.appendChild(toetsenrij);
  var klok = null;
  function startKlok() {
    clearInterval(klok); var eind = Date.now() + 600 * 1000;
    function tik() {
      if (klaar) return clearInterval(klok);
      var rest = Math.max(0, Math.round((eind - Date.now()) / 1000));
      melding.textContent = "Nog " + rest + " seconden om het rooster te vullen.";
      if (rest <= 0) { clearInterval(klok); klaar = true; Speelhal.klaar({ score: 0, tijdMs: Date.now() - begintijd, zetten: 0, gewonnen: false, detail: "De klok was sneller." }); }
    }
    tik(); klok = setInterval(tik, 1000);
  }
  function toon(waarde) {
    return LETTERS ? "ABCDEFGHIJKLMNOPQRST".charAt(waarde) : String(waarde + 1);
  }
  function bouwOplossing() {
    var i, j, b, s, t, hulp, v;
    oplossing = [];
    for (i = 0; i < N; i++) {
      oplossing.push([]);
      for (j = 0; j < N; j++) oplossing[i].push((C * (i % R) + Math.floor(i / R) + j) % N);
    }
    for (b = 0; b + R <= N; b += R) {
      for (i = b; i < b + R; i++) {
        t = b + Math.floor(rand() * R);
        hulp = oplossing[i]; oplossing[i] = oplossing[t]; oplossing[t] = hulp;
      }
    }
    for (s = 0; s + C <= N; s += C) {
      for (j = s; j < s + C; j++) {
        t = s + Math.floor(rand() * C);
        for (i = 0; i < N; i++) { v = oplossing[i][j]; oplossing[i][j] = oplossing[i][t]; oplossing[i][t] = v; }
      }
    }
  }
  function nieuw() {
    bouwOplossing();
    bord = []; gegeven = []; gekozen = -1; klaar = false; begintijd = Date.now();
    var zeker = N >= 15 ? 0.5 : 0.42;
    for (var i = 0; i < N; i++) {
      bord.push([]); gegeven.push([]);
      for (var j = 0; j < N; j++) {
        var vast = rand() < zeker;
        gegeven[i].push(vast);
        bord[i].push(vast ? oplossing[i][j] : -1);
      }
    }
    toetsenrij.innerHTML = "";
    for (var kw = 0; kw < N; kw++) {
      (function (waarde) {
        var knop = document.createElement("button");
        knop.type = "button"; knop.className = "knopje klein";
        knop.textContent = toon(waarde);
        knop.addEventListener("click", function () { vul(waarde); });
        toetsenrij.appendChild(knop);
      })(kw);
    }
    var m = N > 12 ? 30 : 42;
    rooster.style.gridTemplateColumns = "repeat(" + N + ", " + m + "px)";
    rooster.style.gap = "2px";
    startKlok();
    Speelhal.bezig(0);
    teken();
  }
  // Kleur voor de extra vakken van deze variant.
  function extraKleur(i, j) { return null; }
  function teken() {
    rooster.innerHTML = "";
    var m = N > 12 ? 30 : 42;
    for (var i = 0; i < N; i++) {
      for (var j = 0; j < N; j++) {
        var cel = document.createElement("button");
        cel.type = "button"; cel.className = "knopje";
        var bg = gegeven[i][j] ? "#dfe7f5" : (bord[i][j] >= 0 ? "#eefaf0" : "#ffffff");
        var ex = extraKleur(i, j);
        cel.style.cssText = "width:" + m + "px;height:" + m + "px;padding:0;border-radius:4px;" +
          "font-size:" + (N > 12 ? "0.8rem" : "1.05rem") + ";background:" + (ex || bg) + ";";
        if (i * N + j === gekozen) cel.style.outline = "3px solid #2f6df6";
        cel.textContent = bord[i][j] >= 0 ? toon(bord[i][j]) : "";
        (function (r, k) { cel.addEventListener("click", function () { kies(r, k); }); })(i, j);
        rooster.appendChild(cel);
      }
    }
  }
  function kies(i, j) {
    if (klaar || gegeven[i][j]) return;
    gekozen = i * N + j;
    teken();
  }
  function vul(waarde) {
    if (klaar || gekozen < 0) return;
    var i = Math.floor(gekozen / N), j = gekozen % N;
    if (gegeven[i][j]) return;
    bord[i][j] = waarde;
    teken();
    var gevuld = 0, goed = 0;
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      if (bord[r][c] >= 0) gevuld++;
      if (bord[r][c] === oplossing[r][c]) goed++;
    }
    Speelhal.bezig(goed);
    if (goed === N * N) {
      klaar = true;
      clearInterval(klok);
      Speelhal.klaar({ score: Math.round((Date.now() - begintijd) / 1000), tijdMs: Date.now() - begintijd, zetten: gevuld, gewonnen: true, detail: "Rooster voltooid" });
    }
  }
  document.addEventListener("keydown", function (e) {
    var c = e.key;
    if (c >= "1" && c <= "9") vul(parseInt(c, 10) - 1);
    else if (LETTERS && c.length === 1) {
      var idx = "ABCDEFGHIJKLMNOPQRST".indexOf(c.toUpperCase());
      if (idx >= 0) vul(idx);
    }
  });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
