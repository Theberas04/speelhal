// Frogger met verkeer
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var C = 40, KOL = 12, RIJ = 9;
  var STAPEL = false;
  var doek = document.createElement("canvas"); doek.width = KOL * C; doek.height = RIJ * C; vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var kikker, banen, score, levens, gedaan, raf = 0, laatste = 0, toetsen = {}, doelen, wacht = {};
  var WATER = [1, 2], WEG = [4, 5, 6, 7];

  function nieuw() {
    kikker = { c: 5, r: 8 };
    score = 0; levens = 3; gedaan = false; doelen = 0;
    banen = [];
    banen.push({ r: 1, dir: -1, sp: 1.6, obj: maakObj(-1, 1.6, 130) });
    banen.push({ r: 2, dir: 1, sp: 1.4, obj: maakObj(1, 1.4, 150) });
    banen.push({ r: 4, dir: 1, sp: 2.4, obj: maakObj(1, 2.4, 110, true) });
    banen.push({ r: 5, dir: -1, sp: 2.0, obj: maakObj(-1, 2.0, 130, true) });
    banen.push({ r: 6, dir: 1, sp: 2.8, obj: maakObj(1, 2.8, 120, true) });
    banen.push({ r: 7, dir: -1, sp: 2.2, obj: maakObj(-1, 2.2, 140, true) });
    wacht = {};
    Speelhal.bezig(0); laatste = 0;
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }

  function maakObj(dir, sp, breed, isAuto) {
    var obj = [];
    var aantal = 3;
    for (var i = 0; i < aantal; i++) obj.push({ x: dir > 0 ? i * (breed + 120) : KOL * C - i * (breed + 120), breed: breed, auto: !!isAuto, c: Math.random() });
    return obj;
  }

  function loop(ts) {
    if (!laatste) laatste = ts;
    var dt = Math.min(50, ts - laatste) / 16.67; laatste = ts;
    if (!gedaan) stap(dt);
    teken();
    raf = requestAnimationFrame(loop);
  }

  function inBaan(r) { return WATER.indexOf(r) >= 0 || WEG.indexOf(r) >= 0; }

  function stap(dt) {
    banen.forEach(function (b) {
      b.obj.forEach(function (o) {
        o.x += b.dir * b.sp * dt;
        if (b.dir > 0 && o.x > KOL * C + 40) o.x = -o.breed - 40;
        if (b.dir < 0 && o.x < -o.breed - 40) o.x = KOL * C + 40;
      });
    });
    // veilige baan: niets
    if (WATER.indexOf(kikker.r) >= 0) {
      var baan = banen.filter(function (b) { return b.r === kikker.r; })[0];
      var pxm = kikker.c * C + C / 2;
      var log = baan.obj.filter(function (o) { return pxm > o.x && pxm < o.x + o.breed; })[0];
      if (!log) { verlies("verdronken"); return; }
      kikker.c += baan.dir * baan.sp * dt / C;
      if (kikker.c < 0 || kikker.c > KOL - 1) { verlies("weggedreven"); return; }
    }
    if (WEG.indexOf(kikker.r) >= 0) {
      var weg = banen.filter(function (b) { return b.r === kikker.r; })[0];
      var geraakt = weg.obj.some(function (o) {
        var px = kikker.c * C;
        return px + C > o.x + 4 && px < o.x + o.breed - 4;
      });
      if (geraakt) { verlies("aangereden"); return; }
    }
  }

  function verlies(reden) {
    levens--; Speelhal.bezig(score);
    kikker = { c: 5, r: 8 };
    if (levens <= 0) einde(false, reden);
  }

  function einde(gewonnen, reden) { gedaan = true; Speelhal.klaar({ score: score, gewonnen: gewonnen, detail: reden || (doelen + " keer overgestoken") }); }

  function beweeg(dc, dr) {
    if (gedaan) return;
    var nc = kikker.c + dc, nr = kikker.r + dr;
    if (nc < 0 || nc > KOL - 1 || nr < 0 || nr >= RIJ) return;
    if (nr === 0) { score += 100; doelen++; kikker = { c: 5, r: 8 }; Speelhal.bezig(score); if (doelen >= 5) einde(true); return; }
    if (MAZE_WATER(nr)) { /* altijd toestaan */ }
    kikker.c = nc; kikker.r = nr;
  }
  function MAZE_WATER(r) { return false; }

  function teken() {
    stift.fillStyle = "#0e1117"; stift.fillRect(0, 0, KOL * C, RIJ * C);
    // doelen bovenaan
    stift.fillStyle = "#14532d"; stift.fillRect(0, 0, KOL * C, C);
    for (var i = 0; i < 4; i++) { stift.fillStyle = "#22c55e"; stift.fillRect((1.5 + i * 3) * C, C * 0.3, C, C * 0.4); }
    // water
    [1, 2].forEach(function (r) { stift.fillStyle = "#1e3a8a"; stift.fillRect(0, r * C, KOL * C, C); });
    // midden
    stift.fillStyle = "#334155"; stift.fillRect(0, 3 * C, KOL * C, C);
    // weg
    [4, 5, 6, 7].forEach(function (r) { stift.fillStyle = "#1f2937"; stift.fillRect(0, r * C, KOL * C, C); });
    // start
    stift.fillStyle = "#14532d"; stift.fillRect(0, 8 * C, KOL * C, C);
    banen.forEach(function (b) {
      b.obj.forEach(function (o) {
        if (WATER.indexOf(b.r) >= 0) {
          stift.fillStyle = STAPEL ? "#65a30d" : "#92400e";
          stift.fillRect(o.x, b.r * C + 8, o.breed, C - 16);
          if (STAPEL) { stift.fillStyle = "#365314"; stift.fillRect(o.x + 8, b.r * C + 10, 6, 6); stift.fillRect(o.x + o.breed - 14, b.r * C + 10, 6, 6); }
        } else {
          stift.fillStyle = ["#ef4444", "#f59e0b", "#22d3ee"][Math.floor(o.c * 3)];
          stift.fillRect(o.x, b.r * C + 10, o.breed, C - 20);
          stift.fillStyle = "#0e1117"; stift.fillRect(o.x + 12, b.r * C + 14, 10, 6); stift.fillRect(o.x + o.breed - 24, b.r * C + 14, 10, 6);
        }
      });
    });
    stift.fillStyle = "#22c55e";
    var px = kikker.c * C, py = kikker.r * C;
    stift.beginPath(); stift.arc(px + C / 2, py + C / 2, C * 0.32, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#0e1117"; stift.beginPath(); stift.arc(px + C * 0.38, py + C * 0.4, 3, 0, Math.PI * 2); stift.arc(px + C * 0.62, py + C * 0.4, 3, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#94a3b8"; stift.font = "13px system-ui, sans-serif";
    stift.fillText("Score " + score + "  Levens " + levens + "  Over " + doelen + "/5", 8, RIJ * C - 6);
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowup" || k === "w") beweeg(0, -1);
    else if (k === "arrowdown" || k === "s") beweeg(0, 1);
    else if (k === "arrowleft" || k === "a") beweeg(-1, 0);
    else if (k === "arrowright" || k === "d") beweeg(1, 0);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
