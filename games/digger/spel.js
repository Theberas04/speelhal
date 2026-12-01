// Digger: graaf gangen, duw stenen en raap alle edelstenen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 12, H = 10, T = 42;
  var doek = document.createElement("canvas");
  doek.width = B * T; doek.height = H * T;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var stenen, edel, gegraven, speler, monster, score, klaar, loop, tick;

  function rand(x, y) { return x <= 0 || y <= 0 || x >= B - 1 || y >= H - 1; }
  function steenOp(x, y) {
    for (var i = 0; i < stenen.length; i++) if (stenen[i].x === x && stenen[i].y === y) return i;
    return -1;
  }

  function nieuw() {
    stenen = []; edel = {}; gegraven = {};
    speler = { x: 2, y: 2 };
    monster = { x: B - 2, y: H - 2 };
    var plekken = [];
    for (var y = 1; y < H - 1; y++) for (var x = 1; x < B - 1; x++) {
      if (Math.abs(x - 2) + Math.abs(y - 2) > 3 && !(x === monster.x && y === monster.y)) plekken.push([x, y]);
    }
    for (var i = plekken.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = plekken[i]; plekken[i] = plekken[j]; plekken[j] = t;
    }
    for (var e = 0; e < 9 && e < plekken.length; e++) edel[plekken[e][0] + "," + plekken[e][1]] = true;
    for (var s = 9; s < 16 && s < plekken.length; s++) stenen.push({ x: plekken[s][0], y: plekken[s][1] });
    score = 0; klaar = false; tick = 0;
    gegraven[speler.x + "," + speler.y] = true;
    Speelhal.bezig(0);
    teken();
    clearInterval(loop);
    loop = setInterval(stap, 200);
  }

  function graaf(x, y) {
    if (rand(x, y)) return;
    var si = steenOp(x, y);
    if (si >= 0) {
      var bx = x + (x - speler.x), by = y + (y - speler.y);
      if (rand(bx, by) || steenOp(bx, by) >= 0) return;
      stenen[si] = { x: bx, y: by };
    }
    speler = { x: x, y: y };
    gegraven[x + "," + y] = true;
    if (edel[x + "," + y]) { delete edel[x + "," + y]; score += 10; Speelhal.bezig(score); }
    if (monster.x === x && monster.y === y) return einde(false);
    if (Object.keys(edel).length === 0) return einde(true);
    teken();
  }

  function stap() {
    if (klaar) return;
    tick++;
    if (tick % 2 !== 0) return;
    var beste = null, bd = 1e9;
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
      var nx = monster.x + d[0], ny = monster.y + d[1];
      if (rand(nx, ny) || steenOp(nx, ny) >= 0) return;
      var dd = Math.abs(nx - speler.x) + Math.abs(ny - speler.y);
      if (dd < bd) { bd = dd; beste = [nx, ny]; }
    });
    if (beste) { monster.x = beste[0]; monster.y = beste[1]; }
    if (monster.x === speler.x && monster.y === speler.y) return einde(false);
    teken();
  }

  function beweeg(dx, dy) { if (!klaar) graaf(speler.x + dx, speler.y + dy); }

  function einde(gewonnen) {
    klaar = true;
    clearInterval(loop);
    Speelhal.klaar({ score: score, gewonnen: gewonnen, detail: gewonnen ? "alles geraapt" : "gepakt door het monster" });
  }

  function teken() {
    stift.fillStyle = "#8a5a34";
    stift.fillRect(0, 0, doek.width, doek.height);
    stift.fillStyle = "#6b4526";
    for (var y = 0; y < H; y++) for (var x = 0; x < B; x++) if (rand(x, y)) stift.fillRect(x * T, y * T, T, T);
    stift.fillStyle = "#2b2118";
    Object.keys(gegraven).forEach(function (k) { var p = k.split(","); stift.fillRect(Number(p[0]) * T, Number(p[1]) * T, T, T); });
    Object.keys(edel).forEach(function (k) {
      var p = k.split(","), cx = Number(p[0]) * T + T / 2, cy = Number(p[1]) * T + T / 2;
      stift.fillStyle = "#48d1ff";
      stift.beginPath();
      stift.moveTo(cx, cy - T * 0.3); stift.lineTo(cx + T * 0.3, cy);
      stift.lineTo(cx, cy + T * 0.3); stift.lineTo(cx - T * 0.3, cy);
      stift.closePath(); stift.fill();
    });
    stenen.forEach(function (s) {
      stift.fillStyle = "#9aa0a6";
      stift.beginPath(); stift.arc(s.x * T + T / 2, s.y * T + T / 2, T * 0.34, 0, Math.PI * 2); stift.fill();
    });
    stift.fillStyle = "#ef476f";
    stift.beginPath(); stift.arc(monster.x * T + T / 2, monster.y * T + T / 2, T * 0.3, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#f2c14e";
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
