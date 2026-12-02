// Woordwest: zoek de woorden in het letterrooster.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 10, CEL = 46;
  var doek = document.createElement("canvas");
  doek.width = doek.height = N * CEL;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var meld = document.createElement("p");
  meld.className = "klad";
  vlak.appendChild(meld);

  var LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  var BANK = ["KAT", "MAAN", "WATER", "VOET", "BROOD", "MOLEN", "VIS", "TAND", "BLOEM", "STEEN"];
  var RICHTING = [[0, 1], [1, 0], [1, 1], [1, -1], [0, -1], [-1, 0]];
  var rooster, woorden, gevonden, begin, klaar, zetten;

  function nieuw() {
    rooster = [];
    for (var i = 0; i < N * N; i++) rooster.push("");
    woorden = [];
    var bank = BANK.slice();
    for (var b = bank.length - 1; b > 0; b--) { var j = Math.floor(Math.random() * (b + 1)), t = bank[b]; bank[b] = bank[j]; bank[j] = t; }
    bank.slice(0, 6).forEach(function (w) {
      for (var poging = 0; poging < 60; poging++) {
        var d = RICHTING[Math.floor(Math.random() * RICHTING.length)];
        var r = Math.floor(Math.random() * N), c = Math.floor(Math.random() * N);
        var er = r + (w.length - 1) * d[0], ec = c + (w.length - 1) * d[1];
        if (er < 0 || ec < 0 || er >= N || ec >= N) continue;
        var past = true;
        for (var k = 0; k < w.length; k++) {
          var rr = r + k * d[0], cc = c + k * d[1];
          if (rooster[rr * N + cc] && rooster[rr * N + cc] !== w[k]) { past = false; break; }
        }
        if (!past) continue;
        for (var m = 0; m < w.length; m++) { var r2 = r + m * d[0], c2 = c + m * d[1]; rooster[r2 * N + c2] = w[m]; }
        woorden.push(w);
        break;
      }
    });
    for (var g = 0; g < N * N; g++) if (!rooster[g]) rooster[g] = LETTERS[Math.floor(Math.random() * 26)];
    gevonden = woorden.map(function () { return false; });
    begin = -1; klaar = false; zetten = 0;
    meld.textContent = "Klik het eerste en het laatste lettervak van een woord.";
    Speelhal.bezig(0);
    teken();
  }

  function lijn(a, b) {
    var x1 = a % N, y1 = Math.floor(a / N), x2 = b % N, y2 = Math.floor(b / N);
    var dx = Math.sign(x2 - x1), dy = Math.sign(y2 - y1);
    if (x1 !== x2 && y1 !== y2 && Math.abs(x2 - x1) !== Math.abs(y2 - y1)) return null;
    var cellen = [], x = x1, y = y1, budget = 60;
    while (budget-- > 0) {
      cellen.push(y * N + x);
      if (x === x2 && y === y2) break;
      x += dx; y += dy;
    }
    return cellen;
  }

  function kies(i) {
    if (klaar || i < 0) return;
    if (begin < 0) { begin = i; teken(); return; }
    var cellen = lijn(begin, i);
    begin = -1;
    if (!cellen) { teken(); return; }
    var tekst = cellen.map(function (c) { return rooster[c]; }).join("");
    var omgekeerd = tekst.split("").reverse().join("");
    zetten++;
    var raak = -1;
    woorden.forEach(function (w, idx) { if (!gevonden[idx] && (w === tekst || w === omgekeerd)) raak = idx; });
    if (raak >= 0) {
      gevonden[raak] = true;
      woorden[woorden[raak] + "_cellen"] = cellen;
    }
    teken();
    var alles = gevonden.every(function (g) { return g; });
    if (alles) {
      klaar = true;
      Speelhal.klaar({ score: woorden.length * 10, zetten: zetten, gewonnen: true, detail: "alle woorden gevonden" });
    }
  }

  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, doek.width, doek.height);
    for (var i = 0; i < N * N; i++) {
      var x = (i % N) * CEL, y = Math.floor(i / N) * CEL;
      stift.fillStyle = i === begin ? "#fde047" : "#ffffff";
      stift.fillRect(x, y, CEL, CEL);
      stift.strokeStyle = "#e6e8f0"; stift.strokeRect(x, y, CEL, CEL);
      stift.fillStyle = i === begin ? "#1b1f2a" : "#2563eb";
      stift.font = "bold 20px system-ui, sans-serif";
      stift.textAlign = "center"; stift.textBaseline = "middle";
      stift.fillText(rooster[i], x + CEL / 2, y + CEL / 2);
      stift.textAlign = "left"; stift.textBaseline = "alphabetic";
    }
    woorden.forEach(function (w, idx) {
      if (!gevonden[idx]) return;
      (woorden[w + "_cellen"] || []).forEach(function (c) {
        var x = (c % N) * CEL, y = Math.floor(c / N) * CEL;
        stift.strokeStyle = "#0f9d58"; stift.lineWidth = 3; stift.strokeRect(x + 2, y + 2, CEL - 4, CEL - 4);
      });
    });
  }

  function cel(e) {
    var r = doek.getBoundingClientRect();
    var cx = ((e.touches ? e.touches[0].clientX : e.clientX) - r.left) * (doek.width / r.width);
    var cy = ((e.touches ? e.touches[0].clientY : e.clientY) - r.top) * (doek.height / r.height);
    var x = Math.floor(cx / CEL), y = Math.floor(cy / CEL);
    if (x < 0 || y < 0 || x >= N || y >= N) return -1;
    return y * N + x;
  }
  doek.addEventListener("click", function (e) { kies(cel(e)); });
  doek.addEventListener("touchstart", function (e) { kies(cel(e)); e.preventDefault(); }, { passive: false });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
