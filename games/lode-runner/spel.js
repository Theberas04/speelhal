// Lode Runner: graaf kuilen om de achtervolgers te vangen en raap al het goud.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 14, H = 10, T = 40;
  var doek = document.createElement("canvas");
  doek.width = B * T; doek.height = H * T;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var muren, kuil, goud, speler, jagers, score, klaar, loop, tick;

  function rand(x, y) { return x <= 0 || y <= 0 || x >= B - 1 || y >= H - 1; }
  function muurOp(x, y) {
    if (rand(x, y)) return true;
    for (var i = 0; i < muren.length; i++) if (muren[i].x === x && muren[i].y === y) return true;
    return false;
  }
  function vrij(x, y) { return !muurOp(x, y) && !kuil[x + "," + y]; }

  function nieuw() {
    muren = []; kuil = {}; goud = {};
    var rijen = [3, 6];
    rijen.forEach(function (ry) {
      for (var x = 1; x < B - 1; x++) if (Math.random() < 0.75) muren.push({ x: x, y: ry });
    });
    speler = { x: 1, y: 1 };
    jagers = [{ x: B - 2, y: H - 2, stuk: 0 }];
    var plekken = [];
    for (var y = 1; y < H - 1; y++) for (var x = 1; x < B - 1; x++) {
      if (!(x <= 1 && y <= 1) && !muurOp(x, y)) plekken.push([x, y]);
    }
    for (var i = plekken.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = plekken[i]; plekken[i] = plekken[j]; plekken[j] = t;
    }
    for (var g = 0; g < 10 && g < plekken.length; g++) goud[plekken[g][0] + "," + plekken[g][1]] = true;
    score = 0; klaar = false; tick = 0;
    Speelhal.bezig(0);
    teken();
    clearInterval(loop);
    loop = setInterval(stap, 220);
  }

  function beweeg(dx, dy) {
    if (klaar) return;
    var nx = speler.x + dx, ny = speler.y + dy;
    if (rand(nx, ny)) return;
    var mi = -1;
    for (var i = 0; i < muren.length; i++) if (muren[i].x === nx && muren[i].y === ny) mi = i;
    if (mi >= 0) {
      // Graaf de muur tot een kuil en stap erin.
      muren.splice(mi, 1);
      kuil[nx + "," + ny] = 22;
    } else if (kuil[nx + "," + ny]) {
      return;
    }
    speler = { x: nx, y: ny };
    if (goud[nx + "," + ny]) { delete goud[nx + "," + ny]; score += 10; Speelhal.bezig(score); }
    if (Object.keys(goud).length === 0) return einde(true);
    teken();
  }

  function stap() {
    if (klaar) return;
    tick++;
    Object.keys(kuil).forEach(function (k) {
      kuil[k]--;
      if (kuil[k] <= 0) delete kuil[k];
    });
    jagers.forEach(function (jg) {
      if (jg.stuk > 0) { jg.stuk--; return; }
      var zitInKuil = kuil[jg.x + "," + jg.y];
      var keuzes = [], bd = 1e9, beste = null;
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
        var nx = jg.x + d[0], ny = jg.y + d[1];
        if (rand(nx, ny) || muurOp(nx, ny)) return;
        var dd = Math.abs(nx - speler.x) + Math.abs(ny - speler.y);
        if (dd < bd) { bd = dd; beste = [nx, ny]; }
      });
      if (beste) { jg.x = beste[0]; jg.y = beste[1]; }
      if (kuil[jg.x + "," + jg.y]) jg.stuk = 18;
      if (jg.x === speler.x && jg.y === speler.y) klaar = true;
    });
    if (klaar) return einde(false);
    teken();
  }

  function einde(gewonnen) {
    klaar = true;
    clearInterval(loop);
    Speelhal.klaar({ score: score, gewonnen: gewonnen, detail: gewonnen ? "al het goud" : "gegrepen" });
  }

  function teken() {
    stift.fillStyle = "#0f172a";
    stift.fillRect(0, 0, doek.width, doek.height);
    muren.forEach(function (m) {
      stift.fillStyle = "#b45309";
      stift.fillRect(m.x * T + 1, m.y * T + 1, T - 2, T - 2);
      stift.fillStyle = "#d97706";
      stift.fillRect(m.x * T + 4, m.y * T + 4, T - 8, T - 8);
    });
    Object.keys(kuil).forEach(function (k) {
      var p = k.split(",");
      stift.fillStyle = "#111827";
      stift.fillRect(Number(p[0]) * T + 2, Number(p[1]) * T + 6, T - 4, T - 8);
    });
    Object.keys(goud).forEach(function (k) {
      var p = k.split(","), cx = Number(p[0]) * T + T / 2, cy = Number(p[1]) * T + T / 2;
      stift.fillStyle = "#facc15";
      stift.beginPath(); stift.arc(cx, cy, T * 0.28, 0, Math.PI * 2); stift.fill();
    });
    jagers.forEach(function (jg) {
      stift.fillStyle = jg.stuk > 0 ? "#f97316" : "#ef476f";
      stift.beginPath(); stift.arc(jg.x * T + T / 2, jg.y * T + T / 2, T * 0.3, 0, Math.PI * 2); stift.fill();
    });
    stift.fillStyle = "#38bdf8";
    stift.beginPath(); stift.arc(speler.x * T + T / 2, speler.y * T + T / 2, T * 0.32, 0, Math.PI * 2); stift.fill();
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
