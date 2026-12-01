// Bomberman-lite: leg bommen, blaas muren op en versla alle vijanden.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 13, H = 11, T = 40;
  var doek = document.createElement("canvas");
  doek.width = B * T; doek.height = H * T;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var blok, bommen, vijanden, speler, score, klaar, loop, tick;
  function hard(x, y) { return x <= 0 || y <= 0 || x >= B - 1 || y >= H - 1 || (x % 2 === 0 && y % 2 === 0); }
  function loopt(x, y) { return !hard(x, y) && !blok[x + "," + y]; }

  function nieuw() {
    blok = {};
    for (var y = 1; y < H - 1; y++) for (var x = 1; x < B - 1; x++) {
      if (!hard(x, y) && Math.random() < 0.32 && !(x <= 2 && y <= 2)) blok[x + "," + y] = true;
    }
    speler = { x: 1, y: 1 };
    vijanden = [{ x: B - 2, y: 1 }, { x: 1, y: H - 2 }];
    bommen = []; score = 0; klaar = false; tick = 0;
    Speelhal.bezig(0);
    teken();
    clearInterval(loop);
    loop = setInterval(stap, 110);
  }

  function beweeg(dx, dy) {
    if (klaar) return;
    var nx = speler.x + dx, ny = speler.y + dy;
    if (!loopt(nx, ny)) return;
    speler = { x: nx, y: ny };
    if (vijanden.some(function (v) { return v.x === nx && v.y === ny; })) return einde(false);
    teken();
  }

  function legBom() {
    if (klaar) return;
    if (bommen.some(function (b) { return b.x === speler.x && b.y === speler.y; })) return;
    bommen.push({ x: speler.x, y: speler.y, af: 11 });
    teken();
  }

  function stap() {
    if (klaar) return;
    tick++;
    for (var i = bommen.length - 1; i >= 0; i--) {
      bommen[i].af--;
      if (bommen[i].af <= 0) knal(bommen.splice(i, 1)[0]);
      if (klaar) return;
    }
    if (tick % 6 === 0) {
      vijanden.forEach(function (v) {
        var keuzes = [];
        [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
          if (loopt(v.x + d[0], v.y + d[1])) keuzes.push(d);
        });
        if (keuzes.length) {
          var d = keuzes[Math.floor(Math.random() * keuzes.length)];
          v.x += d[0]; v.y += d[1];
        }
        if (v.x === speler.x && v.y === speler.y) klaar = true;
      });
      if (klaar) return einde(false);
      teken();
    }
  }

  function knal(bom) {
    var cellen = [[bom.x, bom.y]];
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
      for (var s = 1; s <= 2; s++) {
        var x = bom.x + d[0] * s, y = bom.y + d[1] * s;
        if (hard(x, y)) break;
        cellen.push([x, y]);
        if (blok[x + "," + y]) break;
      }
    });
    var geraakt = false;
    cellen.forEach(function (c) {
      var k = c[0] + "," + c[1];
      if (blok[k]) { delete blok[k]; score += 5; Speelhal.bezig(score); }
      vijanden = vijanden.filter(function (v) { return !(v.x === c[0] && v.y === c[1]); });
      if (speler.x === c[0] && speler.y === c[1]) geraakt = true;
    });
    if (geraakt) return einde(false);
    if (vijanden.length === 0) return einde(true);
    teken();
  }

  function einde(gewonnen) {
    klaar = true;
    clearInterval(loop);
    Speelhal.klaar({ score: score, gewonnen: gewonnen, detail: gewonnen ? "alle vijanden verslagen" : "geraakt" });
  }

  function teken() {
    stift.fillStyle = "#1f7a3a";
    stift.fillRect(0, 0, doek.width, doek.height);
    for (var y = 0; y < H; y++) for (var x = 0; x < B; x++) {
      if ((x + y) % 2 === 0) { stift.fillStyle = "#22863f"; stift.fillRect(x * T, y * T, T, T); }
      if (hard(x, y)) { stift.fillStyle = "#4b5563"; stift.fillRect(x * T + 2, y * T + 2, T - 4, T - 4); }
    }
    Object.keys(blok).forEach(function (k) {
      var p = k.split(",");
      stift.fillStyle = "#b45309";
      stift.fillRect(Number(p[0]) * T + 3, Number(p[1]) * T + 3, T - 6, T - 6);
      stift.fillStyle = "#d97706";
      stift.fillRect(Number(p[0]) * T + 8, Number(p[1]) * T + 8, T - 16, T - 16);
    });
    bommen.forEach(function (b) {
      stift.fillStyle = b.af < 4 ? "#f87171" : "#111827";
      stift.beginPath(); stift.arc(b.x * T + T / 2, b.y * T + T / 2, T * 0.3, 0, Math.PI * 2); stift.fill();
    });
    vijanden.forEach(function (v) {
      stift.fillStyle = "#a855f7";
      stift.beginPath(); stift.arc(v.x * T + T / 2, v.y * T + T / 2 - 2, T * 0.3, Math.PI, 0);
      stift.lineTo(v.x * T + T * 0.8, v.y * T + T * 0.8);
      stift.lineTo(v.x * T + T * 0.2, v.y * T + T * 0.8);
      stift.closePath(); stift.fill();
    });
    stift.fillStyle = "#facc15";
    stift.beginPath(); stift.arc(speler.x * T + T / 2, speler.y * T + T / 2, T * 0.32, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#1e3a8a";
    stift.beginPath(); stift.arc(speler.x * T + T / 2, speler.y * T + T / 2 - 4, 3, 0, Math.PI * 2); stift.fill();
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowup" || k === "w") beweeg(0, -1);
    else if (k === "arrowdown" || k === "s") beweeg(0, 1);
    else if (k === "arrowleft" || k === "a") beweeg(-1, 0);
    else if (k === "arrowright" || k === "d") beweeg(1, 0);
    else if (k === " ") legBom();
  });
  doek.addEventListener("click", legBom);

  window.spelOpnieuw = nieuw;
  nieuw();
})();
