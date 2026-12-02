// Woordzoeker groot: het lichaam
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["HOOFD", "HART", "HAND", "VOET", "NEUS", "MOND", "ARM", "BEEN", "TAND", "HAAR", "HUID", "BUIK"];
  var N = 12;
  var GEHEIM = null;
  var grid, plaats, gevonden, eerste, klaar, begonnen, startTijd, onthul;
  var tabel = document.createElement("div");
  tabel.className = "grid";
  tabel.style.gridTemplateColumns = "repeat(" + N + ", 40px)";
  tabel.style.gap = "3px";
  vlak.appendChild(tabel);
  var geheimvak = document.createElement("p");
  geheimvak.style.cssText = "font-weight:700;letter-spacing:4px;margin:10px 0 4px;";
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(geheimvak);
  vlak.appendChild(klad);
  var RICHTINGEN = [[0, 1], [1, 0], [1, 1], [1, -1], [0, -1], [-1, 0], [-1, -1], [-1, 1]];
  var letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  function nieuw() {
    grid = [];
    for (var i = 0; i < N * N; i++) grid.push("");
    plaats = []; gevonden = []; eerste = -1; klaar = false; begonnen = false; startTijd = 0; onthul = 0;
    WOORDEN.forEach(function (w) { leg(w); });
    for (var i = 0; i < N * N; i++) if (!grid[i]) grid[i] = letters[Math.floor(Math.random() * 26)];
    Speelhal.bezig(0);
    klad.textContent = "Tik de eerste en dan de laatste letter van een woord.";
    teken();
  }
  function leg(w) {
    for (var poging = 0; poging < 300; poging++) {
      var r = RICHTINGEN[Math.floor(Math.random() * RICHTINGEN.length)];
      var y = Math.floor(Math.random() * N), x = Math.floor(Math.random() * N);
      var cellen = [], ok = true;
      for (var k = 0; k < w.length; k++) {
        var ny = y + r[0] * k, nx = x + r[1] * k;
        if (ny < 0 || nx < 0 || ny >= N || nx >= N) { ok = false; break; }
        var idx = ny * N + nx;
        if (grid[idx] && grid[idx] !== w[k]) { ok = false; break; }
        cellen.push(idx);
      }
      if (!ok) continue;
      cellen.forEach(function (idx, k) { grid[idx] = w[k]; });
      plaats.push({ woord: w, cellen: cellen });
      return;
    }
  }
  function teken() {
    tabel.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      (function (index) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "knopje";
        var g = gevonden.indexOf(index) >= 0;
        b.style.cssText = "width:40px;height:40px;font-weight:700;border-radius:6px;padding:0;" +
          "background:" + (g ? "#0f9d58" : (index === eerste ? "#f6c945" : "#eef1f9")) + ";" +
          "color:" + (g ? "#fff" : "#1c2536") + ";";
        b.textContent = grid[index];
        b.addEventListener("click", function () { klik(index); });
        tabel.appendChild(b);
      })(i);
    }
    if (GEHEIM) {
      var zicht = "";
      for (var k = 0; k < GEHEIM.length; k++) zicht += k < onthul ? GEHEIM[k] : "_";
      geheimvak.textContent = "Geheim woord: " + zicht.split("").join(" ");
    } else {
      geheimvak.textContent = "";
    }
  }
  function klik(i) {
    if (klaar) return;
    if (!begonnen) { begonnen = true; startTijd = Date.now(); }
    if (eerste < 0) { eerste = i; teken(); return; }
    if (i === eerste) { eerste = -1; teken(); return; }
    var a = eerste;
    eerste = -1;
    var p = zoek(a, i);
    if (p) {
      p.cellen.forEach(function (c) { if (gevonden.indexOf(c) < 0) gevonden.push(c); });
      onthul = Math.min(onthul + 1, WOORDEN.length);
      klad.textContent = "Goed: " + p.woord + ". Nog " + (WOORDEN.length - aantal()) + " te gaan.";
      teken();
      if (aantal() === WOORDEN.length) einde();
    } else {
      klad.textContent = "Dat is geen woord. Probeer opnieuw.";
      teken();
    }
  }
  function zoek(a, b) {
    var ay = Math.floor(a / N), ax = a % N, by = Math.floor(b / N), bx = b % N;
    var dy = Math.sign(by - ay), dx = Math.sign(bx - ax);
    if (!dy && !dx) return null;
    if (dy && dx && Math.abs(by - ay) !== Math.abs(bx - ax)) return null;
    var lengte = Math.max(Math.abs(by - ay), Math.abs(bx - ax)) + 1;
    var tekst = "";
    for (var k = 0; k < lengte; k++) tekst += grid[(ay + dy * k) * N + (ax + dx * k)];
    var om = tekst.split("").reverse().join("");
    for (var p = 0; p < plaats.length; p++) {
      if ((plaats[p].woord === tekst || plaats[p].woord === om) && !alGevonden(plaats[p])) return plaats[p];
    }
    return null;
  }
  function alGevonden(p) {
    for (var k = 0; k < p.cellen.length; k++) if (gevonden.indexOf(p.cellen[k]) < 0) return false;
    return true;
  }
  function aantal() {
    var n = 0;
    plaats.forEach(function (p) { if (alGevonden(p)) n++; });
    return n;
  }
  function einde() {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({ score: 0, tijdMs: begonnen ? Date.now() - startTijd : 0, gewonnen: true,
      detail: "alle " + WOORDEN.length + " woorden gevonden" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
