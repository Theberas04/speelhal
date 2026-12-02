(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["FIETS", "TREIN", "BOOT", "BUS", "TRAM", "RAKET", "SCOOTER", "TRACTOR"];
  var GEHEIM = false;
  var N = 12;
  var LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  var raster = [], doel = [], gevondenCellen = [], gevonden = 0, eerste = -1, klaar = false, begintijd = 0;

  var klad = document.createElement("p");
  klad.className = "klad";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", minmax(22px, 28px))";
  rooster.style.gap = "2px";
  vlak.appendChild(klad);
  vlak.appendChild(rooster);

  function plaats(w) {
    var dirs = [[0, 1], [1, 0]];
    for (var poging = 0; poging < 60; poging++) {
      var d = dirs[Math.floor(Math.random() * 2)];
      var dx = d[0], dy = d[1];
      var maxx = N - (dx ? w.length : 1);
      var maxy = N - (dy ? w.length : 1);
      if (maxx < 0 || maxy < 0) return false;
      var x = Math.floor(Math.random() * (maxx + 1));
      var y = Math.floor(Math.random() * (maxy + 1));
      var ok = true;
      for (var i = 0; i < w.length; i++) {
        var cel = raster[(y + dy * i) * N + (x + dx * i)];
        if (cel && cel !== w[i]) { ok = false; break; }
      }
      if (!ok) continue;
      for (var j = 0; j < w.length; j++) raster[(y + dy * j) * N + (x + dx * j)] = w[j];
      return true;
    }
    return false;
  }

  function nieuw() {
    raster = [];
    for (var i = 0; i < N * N; i++) raster.push("");
    doel = [];
    WOORDEN.forEach(function (w) { if (plaats(w)) doel.push(w); });
    if (!doel.length) doel.push(WOORDEN[0]);
    for (var i2 = 0; i2 < N * N; i2++) if (!raster[i2]) raster[i2] = LETTERS[Math.floor(Math.random() * LETTERS.length)];
    gevondenCellen = []; gevonden = 0; eerste = -1; klaar = false; begintijd = Date.now();
    Speelhal.bezig(0);
    teken();
  }

  function leesLijn(a, b) {
    var x1 = a % N, y1 = Math.floor(a / N), x2 = b % N, y2 = Math.floor(b / N);
    var dx = Math.sign(x2 - x1), dy = Math.sign(y2 - y1);
    if (dx === 0 && dy === 0) return null;
    if (dx !== 0 && dy !== 0 && Math.abs(x2 - x1) !== Math.abs(y2 - y1)) return null;
    var uit = [], x = x1, y = y1, stappen = 0;
    while (stappen < N + 1) {
      uit.push(y * N + x);
      if (x === x2 && y === y2) return uit;
      x += dx; y += dy; stappen++;
      if (x < 0 || y < 0 || x >= N || y >= N) return null;
    }
    return null;
  }

  function kiesCel(i) {
    if (klaar) return;
    if (eerste < 0) { eerste = i; teken(); return; }
    if (eerste === i) { eerste = -1; teken(); return; }
    var lijn = leesLijn(eerste, i);
    eerste = -1;
    if (lijn) {
      var w1 = lijn.map(function (k) { return raster[k]; }).join("");
      var w2 = w1.split("").reverse().join("");
      if (doel.indexOf(w1) >= 0 || doel.indexOf(w2) >= 0) {
        lijn.forEach(function (k) { if (gevondenCellen.indexOf(k) < 0) gevondenCellen.push(k); });
        gevonden++;
        Speelhal.bezig(gevonden * 10);
      }
    }
    teken();
    if (gevonden >= doel.length) einde();
  }

  function geheimeTekst() {
    var geheim = "VLIEGTUIG";
    var zicht = geheim.split("").map(function (ch, i) { return i < gevonden ? ch : "_"; }).join(" ");
    return "   Geheim woord: " + zicht;
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje klein";
      knop.style.cssText = "min-height:26px;padding:0;font-size:.8rem;font-weight:600;";
      knop.textContent = raster[i];
      if (gevondenCellen.indexOf(i) >= 0) { knop.style.background = "#d7f5e3"; knop.style.color = "#0f9d58"; }
      if (i === eerste) { knop.style.background = "#fde9c9"; }
      knop.addEventListener("click", (function (k) { return function () { kiesCel(k); }; })(i));
      rooster.appendChild(knop);
    }
    klad.textContent = "Gevonden: " + gevonden + "/" + doel.length + (GEHEIM ? geheimeTekst() : "");
  }

  function einde() {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({
      score: doel.length * 10,
      tijdMs: Date.now() - begintijd,
      zetten: gevonden,
      gewonnen: true,
      detail: "alle " + doel.length + " woorden gevonden"
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
