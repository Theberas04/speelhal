// Mahjong verbinden: verbind gelijke stenen met een pad van hoogstens twee bochten door lege vakjes.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 8, H = 6;
  var FACES = ["\u4E00", "\u4E8C", "\u4E09", "\u56DB", "\u4E94", "\u516D", "\u4E03", "\u516B", "\u4E2D", "\u767C", "\u767D", "\u6771"];
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  // bord met rand van lege vakjes (B+2 x H+2) zodat paden buitenom kunnen lopen.
  var bord, gekozen, klaar, zetten, begin, geselecteerd;
  var rooster = document.createElement("div"); rooster.style.cssText = "display:grid;gap:2px;justify-content:center;";
  var klad = document.createElement("p"); klad.className = "klad";
  var stand = document.createElement("p"); stand.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(rooster); vlak.appendChild(stand);

  function leeg(x, y) { return x >= 0 && x < B + 2 && y >= 0 && y < H + 2 && bord[y][x] === null; }
  function hoek() { return true; }

  function nieuw() {
    bord = [];
    for (var y = 0; y < H + 2; y++) { var r = []; for (var x = 0; x < B + 2; x++) r.push(null); bord.push(r); }
    var kaarten = [];
    for (var i = 0; i < B * H / 2; i++) { var f = FACES[i % FACES.length]; kaarten.push(f); kaarten.push(f); }
    kaarten = schud(kaarten);
    var idx = 0;
    for (var yy = 1; yy <= H; yy++) for (var xx = 1; xx <= B; xx++) { bord[yy][xx] = kaarten[idx++]; }
    gekozen = []; klaar = false; zetten = 0; begin = Date.now(); geselecteerd = null;
    klad.textContent = "Klik twee gelijke stenen die met hoogstens twee bochten verbonden zijn.";
    Speelhal.bezig(0);
    teken();
  }

  // verbonden met max 2 bochten? (drie horizontale/verticale scan)
  function verbonden(a, b) {
    var ax = a.x, ay = a.y, bx = b.x, by = b.y;
    // 0 bochten: zelfde rij/kolom met alles leeg ertussen
    if (recht(ax, ay, bx, by)) return { ok: true, bochten: 0 };
    // 1 bocht
    if (leeg(ax, by) && recht(ax, ay, ax, by) && recht(ax, by, bx, by)) return { ok: true, bochten: 1 };
    if (leeg(bx, ay) && recht(ax, ay, bx, ay) && recht(bx, ay, bx, by)) return { ok: true, bochten: 1 };
    // 2 bochten: horizontaal tussenkolom
    for (var x = 0; x < B + 2; x++) {
      if (x === ax || x === bx) continue;
      if (leeg(x, ay) && leeg(x, by) && recht(ax, ay, x, ay) && recht(x, ay, x, by) && recht(x, by, bx, by)) return { ok: true, bochten: 2 };
    }
    // 2 bochten: verticale tussenrij
    for (var y = 0; y < H + 2; y++) {
      if (y === ay || y === by) continue;
      if (leeg(ax, y) && leeg(bx, y) && recht(ax, ay, ax, y) && recht(ax, y, bx, y) && recht(bx, y, bx, by)) return { ok: true, bochten: 2 };
    }
    return { ok: false };
  }
  function recht(x1, y1, x2, y2) {
    if (x1 === x2) { var lo = Math.min(y1, y2) + 1, hi = Math.max(y1, y2); for (var y = lo; y < hi; y++) if (!leeg(x1, y)) return false; return true; }
    if (y1 === y2) { var lo2 = Math.min(x1, x2) + 1, hi2 = Math.max(x1, x2); for (var x = lo2; x < hi2; x++) if (!leeg(x, y1)) return false; return true; }
    return false;
  }

  function teken() {
    rooster.innerHTML = "";
    rooster.style.gridTemplateColumns = "repeat(" + (B + 2) + ", 46px)";
    for (var y = 0; y < H + 2; y++) for (var x = 0; x < B + 2; x++) {
      var d = document.createElement("div");
      var rand = (x === 0 || x === B + 1 || y === 0 || y === H + 1);
      d.style.cssText = "width:46px;height:46px;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:1.2rem;" +
        (rand ? "background:transparent;" : "border:1px solid #94a3b8;cursor:pointer;background:" + (geselecteerd && geselecteerd.x === x && geselecteerd.y === y ? "#fde68a" : bord[y][x] ? "#fff" : "#f1f5f9") + ";");
      d.textContent = bord[y][x] || "";
      (function (xx, yy) { d.addEventListener("click", function () { klik(xx, yy); }); })(x, y);
      rooster.appendChild(d);
    }
    stand.textContent = "Over: " + bord.flat().filter(function (c) { return c; }).length + " \u2013 zetten: " + zetten;
  }

  function klik(x, y) {
    if (klaar || !bord[y][x]) return;
    if (!geselecteerd) { geselecteerd = { x: x, y: y }; teken(); return; }
    if (geselecteerd.x === x && geselecteerd.y === y) { geselecteerd = null; teken(); return; }
    zetten++;
    if (bord[y][x] === bord[geselecteerd.y][geselecteerd.x] && verbonden(geselecteerd, { x: x, y: y }).ok) {
      bord[y][x] = null; bord[geselecteerd.y][geselecteerd.x] = null;
      Speelhal.bezig(zetten);
      geselecteerd = null;
    } else { klad.textContent = "Niet gelijk of geen pad met hoogstens twee bochten."; }
    teken();
    if (bord.flat().filter(function (c) { return c; }).length === 0) {
      klaar = true;
      Speelhal.klaar({ score: zetten, tijdMs: Date.now() - begin, zetten: zetten, gewonnen: true, detail: "alles weg in " + zetten + " zetten" });
    }
  }

  window.spelOpnieuw = nieuw;
  window.spelTest = {
    verbonden: verbonden,
    bordMaken: function () { nieuw(); return bord.length; },
    speelUit: function () {
      nieuw();
      var stappen = 0;
      while (stappen++ < 5000) {
        var cellen = [];
        for (var y = 1; y <= H; y++) for (var x = 1; x <= B; x++) if (bord[y][x]) cellen.push({ x: x, y: y });
        var gevonden = false;
        for (var a = 0; a < cellen.length && !gevonden; a++) for (var b = a + 1; b < cellen.length && !gevonden; b++) {
          if (cellen[a] && cellen[b] && bord[cellen[a].y][cellen[a].x] === bord[cellen[b].y][cellen[b].x] && verbonden(cellen[a], cellen[b]).ok) {
            klik(cellen[a].x, cellen[a].y); klik(cellen[b].x, cellen[b].y); gevonden = true;
          }
        }
        if (!gevonden) break;
      }
      return { over: bord.flat().filter(function (c) { return c; }).length };
    }
  };
  nieuw();
})();
