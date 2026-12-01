// Boulder Dash: graaf, duw stenen en raap alle diamanten voor je de uitgang haalt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 16, H = 10, T = 38;
  var doek = document.createElement("canvas");
  doek.width = B * T; doek.height = H * T;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var stenen, diamant, gegraven, speler, uitgang, score, klaar, loop;

  function rand(x, y) { return x <= 0 || y <= 0 || x >= B - 1 || y >= H - 1; }
  function steenOp(x, y) {
    for (var i = 0; i < stenen.length; i++) if (stenen[i].x === x && stenen[i].y === y) return i;
    return -1;
  }

  function nieuw() {
    stenen = []; diamant = {}; gegraven = {}; uitgang = null;
    speler = { x: 2, y: 2 };
    var plekken = [];
    for (var y = 1; y < H - 1; y++) for (var x = 1; x < B - 1; x++) if (Math.abs(x - 2) + Math.abs(y - 2) > 2) plekken.push([x, y]);
    for (var i = plekken.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = plekken[i]; plekken[i] = plekken[j]; plekken[j] = t;
    }
    for (var d = 0; d < 12 && d < plekken.length; d++) diamant[plekken[d][0] + "," + plekken[d][1]] = true;
    for (var s = 12; s < 20 && s < plekken.length; s++) stenen.push({ x: plekken[s][0], y: plekken[s][1] });
    score = 0; klaar = false;
    gegraven[speler.x + "," + speler.y] = true;
    Speelhal.bezig(0);
    teken();
    clearInterval(loop);
    loop = setInterval(stap, 170);
  }

  function beweeg(dx, dy) {
    if (klaar) return;
    var nx = speler.x + dx, ny = speler.y + dy;
    if (rand(nx, ny)) return;
    var si = steenOp(nx, ny);
    if (si >= 0) {
      var bx = nx + dx, by = ny + dy;
      if (rand(bx, by) || steenOp(bx, by) >= 0) return;
      stenen[si] = { x: bx, y: by };
    }
    speler = { x: nx, y: ny };
    gegraven[nx + "," + ny] = true;
    if (diamant[nx + "," + ny]) { delete diamant[nx + "," + ny]; score += 15; Speelhal.bezig(score); }
    if (Object.keys(diamant).length === 0 && !uitgang) uitgang = { x: B - 2, y: H - 2 };
    if (uitgang && speler.x === uitgang.x && speler.y === uitgang.y) return einde(true);
    teken();
  }

  function stap() {
    if (klaar) return;
    for (var i = 0; i < stenen.length; i++) {
      var s = stenen[i];
      if (rand(s.x, s.y + 1) || steenOp(s.x, s.y + 1) >= 0) continue;
      if (!gegraven[s.x + "," + (s.y + 1)]) continue;
      if (speler.x === s.x && speler.y === s.y + 1) return einde(false);
      stenen[i] = { x: s.x, y: s.y + 1 };
    }
    teken();
  }

  function einde(gewonnen) {
    klaar = true;
    clearInterval(loop);
    Speelhal.klaar({ score: score, gewonnen: gewonnen, detail: gewonnen ? "de uitgang gehaald" : "verpletterd" });
  }

  function teken() {
    stift.fillStyle = "#8a5a34";
    stift.fillRect(0, 0, doek.width, doek.height);
    stift.fillStyle = "#6b4526";
    for (var y = 0; y < H; y++) for (var x = 0; x < B; x++) if (rand(x, y)) stift.fillRect(x * T, y * T, T, T);
    stift.fillStyle = "#2b2118";
    Object.keys(gegraven).forEach(function (k) { var p = k.split(","); stift.fillRect(Number(p[0]) * T, Number(p[1]) * T, T, T); });
    if (uitgang) {
      stift.fillStyle = "#22c55e";
      stift.fillRect(uitgang.x * T + 4, uitgang.y * T + 4, T - 8, T - 8);
    }
    Object.keys(diamant).forEach(function (k) {
      var p = k.split(","), cx = Number(p[0]) * T + T / 2, cy = Number(p[1]) * T + T / 2;
      stift.fillStyle = "#48d1ff";
      stift.beginPath();
      stift.moveTo(cx, cy - T * 0.32); stift.lineTo(cx + T * 0.3, cy);
      stift.lineTo(cx, cy + T * 0.32); stift.lineTo(cx - T * 0.3, cy);
      stift.closePath(); stift.fill();
    });
    stenen.forEach(function (s) {
      stift.fillStyle = "#9aa0a6";
      stift.beginPath(); stift.arc(s.x * T + T / 2, s.y * T + T / 2, T * 0.34, 0, Math.PI * 2); stift.fill();
    });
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
