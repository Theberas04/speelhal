// Muntjesjager: verzamel alle munten in het doolhof en ontwijk de spoken.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var C = 30, R = 9, K = 9, ROOD = "#e35d6a";
  var doek = document.createElement("canvas");
  doek.width = C * K; doek.height = C * R; vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var doolhof = [];
  for (var yy = 0; yy < R; yy++) {
    var tekst = "", randY = (yy === 0 || yy === R - 1);
    for (var xx = 0; xx < K; xx++)
      tekst += ((xx === 0 || xx === K - 1 || randY) || (yy % 2 === 0 && xx % 2 === 0)) ? "#" : ".";
    doolhof.push(tekst);
  }
  var munten, speler, spoken, score, totaal, klaar, beginTijd, gen = 0, laatste = 0, klok;
  var knip = document.createElement("p");
  knip.className = "klad"; knip.textContent = "Pijltjes of veeg om te lopen. Raap alle munten, blijf uit de buurt van de spoken.";
  vlak.appendChild(knip);

  function open(x, y) { return y >= 0 && y < R && x >= 0 && x < K && doolhof[y].charAt(x) !== "#"; }

  function nieuw() {
    munten = []; score = 0; totaal = 0;
    for (var y = 0; y < R; y++) {
      var rij = [];
      for (var x = 0; x < K; x++) { var m = open(x, y); rij.push(m); if (m) totaal++; }
      munten.push(rij);
    }
    speler = { x: 4, y: 4 };
    munten[4][4] = false; totaal--;
    spoken = [{ x: 1, y: 1, dx: 0, dy: 1 }, { x: 7, y: 1, dx: -1, dy: 0 }, { x: 1, y: 7, dx: 1, dy: 0 }];
    klaar = false; beginTijd = Date.now(); klok = 0; Speelhal.bezig(0); start();
  }

  function beweeg(dx, dy) {
    if (klaar) return;
    var nx = speler.x + dx, ny = speler.y + dy;
    if (!open(nx, ny)) return;
    speler.x = nx; speler.y = ny;
    if (munten[ny][nx]) {
      munten[ny][nx] = false; score++; Speelhal.bezig(score);
      if (score >= totaal) return stop(true, "alle munten geraapt");
    }
    botst();
  }

  function botst() {
    for (var i = 0; i < spoken.length; i++)
      if (spoken[i].x === speler.x && spoken[i].y === speler.y) return stop(false, "gepakt door een spook");
  }

  function spookStap() {
    spoken.forEach(function (s) {
      var opties = [];
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
        if (open(s.x + d[0], s.y + d[1])) opties.push(d);
      });
      var zonderTerug = opties.filter(function (d) { return !(d[0] === -s.dx && d[1] === -s.dy); });
      if (zonderTerug.length) opties = zonderTerug;
      var keuze;
      if (Math.random() < 0.6) {
        opties.sort(function (a, b) {
          var da = Math.abs(s.x + a[0] - speler.x) + Math.abs(s.y + a[1] - speler.y);
          var db = Math.abs(s.x + b[0] - speler.x) + Math.abs(s.y + b[1] - speler.y);
          return da - db;
        });
        keuze = opties[0];
      } else {
        keuze = opties[Math.floor(Math.random() * opties.length)];
      }
      if (!keuze) return;
      s.x += keuze[0]; s.y += keuze[1]; s.dx = keuze[0]; s.dy = keuze[1];
    });
    botst();
  }

  function stop(gewonnen, detail) {
    if (klaar) return; klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, zetten: score,
      gewonnen: gewonnen, detail: detail + " (" + score + "/" + totaal + " munten)" });
  }

  function teken() {
    ctx.fillStyle = "#0a0c1a"; ctx.fillRect(0, 0, C * K, C * R);
    for (var y = 0; y < R; y++) for (var x = 0; x < K; x++) {
      if (!open(x, y)) { ctx.fillStyle = "#2434a0"; ctx.fillRect(x * C + 1, y * C + 1, C - 2, C - 2); continue; }
      if (munten[y][x]) {
        ctx.fillStyle = "#f6c445";
        ctx.beginPath(); ctx.arc(x * C + C / 2, y * C + C / 2, 4.5, 0, Math.PI * 2); ctx.fill();
      }
    }
    spoken.forEach(function (s) {
      var cx = s.x * C + C / 2, cy = s.y * C + C / 2;
      ctx.fillStyle = ROOD;
      ctx.beginPath(); ctx.arc(cx, cy, C * 0.42, Math.PI, 0);
      ctx.lineTo(cx + C * 0.42, cy + C * 0.3); ctx.lineTo(cx - C * 0.42, cy + C * 0.3); ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.beginPath(); ctx.arc(cx - 4, cy - 2, 3, 0, Math.PI * 2); ctx.arc(cx + 4, cy - 2, 3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#111";
      ctx.beginPath(); ctx.arc(cx - 3, cy - 2, 1.4, 0, Math.PI * 2); ctx.arc(cx + 5, cy - 2, 1.4, 0, Math.PI * 2); ctx.fill();
    });
    var px = speler.x * C + C / 2, py = speler.y * C + C / 2;
    ctx.fillStyle = "#ffd23f";
    ctx.beginPath(); ctx.arc(px, py, C * 0.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#111";
    ctx.beginPath(); ctx.arc(px - 3, py - 2, 2, 0, Math.PI * 2); ctx.arc(px + 3, py - 2, 2, 0, Math.PI * 2); ctx.fill();
  }

  function start() {
    laatste = 0; klok = 0; var mijn = ++gen;
    requestAnimationFrame(function lus(nu) {
      if (mijn !== gen || klaar) return;
      if (!laatste) laatste = nu;
      var dt = Math.min(0.05, (nu - laatste) / 1000); laatste = nu;
      klok += dt;
      while (klok >= 0.34 && !klaar) { klok -= 0.34; spookStap(); }
      teken();
      requestAnimationFrame(lus);
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowUp") beweeg(0, -1);
    else if (e.key === "ArrowDown") beweeg(0, 1);
    else if (e.key === "ArrowLeft") beweeg(-1, 0);
    else if (e.key === "ArrowRight") beweeg(1, 0);
  });
  var begin = null;
  doek.addEventListener("pointerdown", function (e) { begin = e; });
  doek.addEventListener("pointerup", function (e) {
    if (!begin) return;
    var dx = e.clientX - begin.clientX, dy = e.clientY - begin.clientY;
    if (Math.abs(dx) > Math.abs(dy)) beweeg(dx > 0 ? 1 : -1, 0); else beweeg(0, dy > 0 ? 1 : -1);
    begin = null;
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
