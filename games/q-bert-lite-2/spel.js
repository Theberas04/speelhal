// Q*bert-lite
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 52, Hh = 30, RIJEN = 7;
  var doek = document.createElement("canvas"); doek.width = RIJEN * W + 40; doek.height = RIJEN * Hh + 80; vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var tegels, speler, vijand, score, levens, gedaan, raf = 0, laatste = 0, acc = 0, vAcc = 0, cx;

  function telTegels() { var n = 0; for (var r = 0; r < RIJEN; r++) n += r + 1; return n; }

  function nieuw() {
    tegels = [];
    for (var r = 0; r < RIJEN; r++) { tegels.push([]); for (var i = 0; i <= r; i++) tegels[r].push(false); }
    speler = { r: 0, i: 0 };
    vijand = { r: 0, i: 0, wacht: 0 };
    score = 0; levens = 3; gedaan = false; acc = 0; vAcc = 0;
    cx = (RIJEN * W + 40) / 2;
    Speelhal.bezig(0); laatste = 0;
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }

  function loop(ts) {
    if (!laatste) laatste = ts;
    var dt = Math.min(80, ts - laatste); laatste = ts;
    if (!gedaan) {
      acc += dt;
      if (acc >= 500) { acc = 0; flip(speler.r, speler.i); }
      vAcc += dt;
      if (vAcc >= 320) { vAcc = 0; stapVijand(); }
    }
    teken();
    raf = requestAnimationFrame(loop);
  }

  function flip(r, i) {
    if (r >= 0 && r < RIJEN && i >= 0 && i <= r) {
      if (!tegels[r][i]) { tegels[r][i] = true; score += 5; Speelhal.bezig(score); }
      if (alle()) einde(true);
    }
  }
  function alle() { for (var r = 0; r < RIJEN; r++) for (var i = 0; i <= r; i++) if (!tegels[r][i]) return false; return true; }

  function stapVijand() {
    if (vijand.r >= RIJEN - 1) { vijand.r = 0; vijand.i = 0; return; }
    vijand.r++;
    vijand.i = Math.floor(Math.random() * (vijand.r + 1));
    if (vijand.r === speler.r && vijand.i === speler.i) {
      levens--; Speelhal.bezig(score);
      speler = { r: 0, i: 0 };
      if (levens <= 0) einde(false);
    }
  }

  function beweeg(dr, di) {
    if (gedaan) return;
    var nr = speler.r + dr, ni = speler.i + di;
    if (nr < 0 || nr >= RIJEN) return;
    if (ni < 0 || ni > nr) return;
    speler.r = nr; speler.i = ni;
  }

  function einde(gewonnen) { gedaan = true; Speelhal.klaar({ score: score, gewonnen: gewonnen, detail: gewonnen ? "hele piramide gekleurd" : "geraakt door de bal" }); }

  function vak(r, i) {
    var startX = cx - (r + 1) * W / 2;
    return { x: startX + i * W + W / 2, y: 30 + r * Hh + Hh / 2 };
  }

  function teken() {
    stift.fillStyle = "#0e1117"; stift.fillRect(0, 0, doek.width, doek.height);
    for (var r = 0; r < RIJEN; r++) for (var i = 0; i <= r; i++) {
      var v = vak(r, i);
      stift.fillStyle = tegels[r][i] ? "#a855f7" : "#2563eb";
      stift.beginPath(); stift.moveTo(v.x, v.y - Hh / 2); stift.lineTo(v.x + W / 2, v.y); stift.lineTo(v.x, v.y + Hh / 2); stift.lineTo(v.x - W / 2, v.y); stift.closePath(); stift.fill();
      stift.strokeStyle = "#0e1117"; stift.stroke();
    }
    var sv = vak(speler.r, speler.i);
    stift.fillStyle = "#facc15";
    stift.beginPath(); stift.arc(sv.x, sv.y, 8, 0, Math.PI * 2); stift.fill();
    var vv = vak(vijand.r, vijand.i);
    stift.fillStyle = "#ef4444";
    stift.beginPath(); stift.arc(vv.x, vv.y - 6, 7, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#94a3b8"; stift.font = "13px system-ui, sans-serif";
    stift.fillText("Score " + score + "  Levens " + levens, 8, doek.height - 8);
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "a") beweeg(1, 0);
    else if (k === "d") beweeg(1, 1);
    else if (k === "q") beweeg(-1, -1);
    else if (k === "e") beweeg(-1, 0);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
