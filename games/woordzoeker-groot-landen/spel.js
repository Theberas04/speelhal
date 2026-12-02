// Woordzoeker: landen. Zoek de woorden in het letterrooster.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 12;
  var WOORDEN = ["nederland", "duitsland", "frankrijk", "spanje", "italie", "zweden", "japan", "egypte"];
  var GEHEIM = null;
  var LETTERS = "abcdefghijklmnopqrstuvwxyz";
  var RICHTINGEN = [[1, 0], [0, 1], [1, 1]];
  var rooster, gevondenWoord, gevondenCel, eerste, klaar, startTijd, klokId, onthuld;
  var grid = document.createElement("div");
  grid.className = "grid";
  grid.style.gridTemplateColumns = "repeat(" + B + ", minmax(0, 1fr))";
  grid.style.gap = "2px";
  grid.style.width = "100%";
  grid.style.maxWidth = "460px";
  vlak.appendChild(grid);
  var lijst = document.createElement("div");
  lijst.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width:520px;margin-top:10px";
  vlak.appendChild(lijst);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    if (klokId) { clearInterval(klokId); klokId = null; }
    rooster = [];
    for (var y = 0; y < B; y++) { rooster.push([]); for (var x = 0; x < B; x++) rooster[y].push(""); }
    var plaatsen = WOORDEN.map(function () { return null; });
    for (var i = 0; i < WOORDEN.length; i++) {
      var w = WOORDEN[i], gezet = false;
      for (var p = 0; p < 300 && !gezet; p++) {
        var d = RICHTINGEN[Math.floor(Math.random() * RICHTINGEN.length)];
        var dx = d[0], dy = d[1];
        var maxX = B - 1 - dx * (w.length - 1);
        var maxY = B - 1 - dy * (w.length - 1);
        if (maxX < 0 || maxY < 0) continue;
        var sx = Math.floor(Math.random() * (maxX + 1));
        var sy = Math.floor(Math.random() * (maxY + 1));
        var vrij = true;
        for (var j = 0; j < w.length; j++) {
          var yy = sy + dy * j, xx = sx + dx * j;
          if (rooster[yy][xx] && rooster[yy][xx] !== w[j]) { vrij = false; break; }
        }
        if (!vrij) continue;
        var cels = [];
        for (var k = 0; k < w.length; k++) {
          var cy = sy + dy * k, cx = sx + dx * k;
          rooster[cy][cx] = w[k];
          cels.push([cy, cx]);
        }
        plaatsen[i] = cels; gezet = true;
      }
    }
    for (var y2 = 0; y2 < B; y2++) for (var x2 = 0; x2 < B; x2++) {
      if (!rooster[y2][x2]) rooster[y2][x2] = LETTERS[Math.floor(Math.random() * 26)];
    }
    gevondenWoord = WOORDEN.map(function () { return false; });
    gevondenCel = [];
    for (var a = 0; a < B; a++) { gevondenCel.push([]); for (var b = 0; b < B; b++) gevondenCel[a].push(false); }
    eerste = null; klaar = false; startTijd = Date.now(); onthuld = 0;
    klad.textContent = "Klik op de eerste en dan op de laatste letter van een woord.";
    Speelhal.bezig(0);
    teken();
    klokId = setInterval(function () {
      if (!klaar) klad.textContent = "Tijd: " + window.SpeelhalTijd(Date.now() - startTijd);
    }, 400);
  }

  function kiesCel(y, x) {
    if (klaar) return;
    if (!eerste) { eerste = [y, x]; teken(); return; }
    var regel = lijn(eerste, [y, x]);
    if (regel) {
      var tekst = regel.map(function (c) { return rooster[c[0]][c[1]]; }).join("");
      var omgekeerd = tekst.split("").reverse().join("");
      for (var i = 0; i < WOORDEN.length; i++) {
        if (!gevondenWoord[i] && (WOORDEN[i] === tekst || WOORDEN[i] === omgekeerd)) {
          gevondenWoord[i] = true;
          regel.forEach(function (c) { gevondenCel[c[0]][c[1]] = true; });
          eerste = null;
          if (GEHEIM) onthuld = Math.min(GEHEIM.length, gevondenWoord.filter(Boolean).length);
          if (gevondenWoord.every(Boolean)) {
            klaar = true;
            var sec = Math.round((Date.now() - startTijd) / 1000);
            Speelhal.klaar({ score: sec, tijdMs: Date.now() - startTijd, zetten: sec, gewonnen: true,
              detail: GEHEIM ? ("geheim woord: " + GEHEIM) : "alle woorden gevonden" });
          }
          teken();
          return;
        }
      }
    }
    eerste = [y, x];
    teken();
  }

  function lijn(a, b) {
    var dy = b[0] - a[0], dx = b[1] - a[1];
    var stappen = Math.max(Math.abs(dx), Math.abs(dy));
    if (stappen < 1) return null;
    if (!(dx === 0 || dy === 0 || Math.abs(dx) === Math.abs(dy))) return null;
    var sy = Math.sign(dy), sx = Math.sign(dx), uit = [];
    for (var i = 0; i <= stappen; i++) uit.push([a[0] + sy * i, a[1] + sx * i]);
    return uit;
  }

  function teken() {
    grid.innerHTML = "";
    for (var y = 0; y < B; y++) for (var x = 0; x < B; x++) {
      var c = document.createElement("button");
      c.type = "button";
      c.style.cssText = "border:none;border-radius:6px;padding:0;min-height:26px;font-weight:700;text-transform:uppercase;font-size:.85rem;cursor:pointer;background:" +
        (gevondenCel[y][x] ? "#0f9d58;color:#fff" : (eerste && eerste[0] === y && eerste[1] === x ? "#2563eb;color:#fff" : "#fff;color:#1b1f2a;border:1px solid #e6e8f0")) + ";";
      c.textContent = rooster[y][x];
      (function (cy, cx) { c.addEventListener("click", function () { kiesCel(cy, cx); }); })(y, x);
      grid.appendChild(c);
    }
    lijst.innerHTML = "";
    WOORDEN.forEach(function (w, i) {
      var s = document.createElement("span");
      s.style.cssText = "font-weight:700;text-transform:uppercase;" + (gevondenWoord[i] ? "color:#0f9d58;text-decoration:line-through" : "color:#1b1f2a");
      s.textContent = w;
      lijst.appendChild(s);
    });
    if (GEHEIM) {
      var g = document.createElement("div");
      g.style.cssText = "width:100%;text-align:center;color:#7c3aed;font-weight:700";
      g.textContent = "Geheim: " + GEHEIM.split("").map(function (l, i) { return i < onthuld ? l : "_"; }).join(" ");
      lijst.appendChild(g);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
