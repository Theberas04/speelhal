// Snake met snelheidskeuze
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var K = 24, B = 20, H = 15;
  var WRAP = false, DONKER = false, GOUD = false, GIF = false, KIES = true;
  var doek = document.createElement("canvas");
  doek.width = B * K; doek.height = H * K;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var knoppenRij = document.createElement("div");
  knoppenRij.className = "grid";
  knoppenRij.style.cssText = "grid-template-columns:repeat(3,1fr);gap:.5rem;max-width:420px;margin-top:.6rem;";
  vlak.appendChild(knoppenRij);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  var slang, dir, volgendeDir, appel, goud, gif, score, gedaan, snelheidMs, raf = 0, laatste = 0, acc = 0;

  function nieuw() {
    if (KIES && !snelheidMs) { toonKeuze(); return; }
    start();
  }

  function toonKeuze() {
    knoppenRij.innerHTML = "";
    klad.textContent = "Kies je tempo om te beginnen.";
    [["Rustig", 180], ["Normaal", 120], ["Snel", 80]].forEach(function (p) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein"; b.textContent = p[0];
      b.addEventListener("click", function () { snelheidMs = p[1]; knoppenRij.innerHTML = ""; start(); });
      knoppenRij.appendChild(b);
    });
  }

  function start() {
    knoppenRij.innerHTML = "";
    if (!snelheidMs) snelheidMs = 130;
    slang = [{ x: 8, y: 7 }, { x: 7, y: 7 }, { x: 6, y: 7 }];
    dir = { x: 1, y: 0 }; volgendeDir = dir;
    score = 0; gedaan = false; acc = 0;
    legAppel(); goud = null; gif = null;
    Speelhal.bezig(0);
    klad.textContent = WRAP ? "Door de rand er weer in." : DONKER ? "Je ziet alleen een stukje." : "Pijltjes of WASD om te sturen.";
    laatste = 0;
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }

  function vrijVak() {
    for (var p = 0; p < 300; p++) {
      var x = Math.floor(Math.random() * B), y = Math.floor(Math.random() * H);
      var bezet = slang.some(function (s) { return s.x === x && s.y === y; });
      if (appel && appel.x === x && appel.y === y) bezet = true;
      if (goud && goud.x === x && goud.y === y) bezet = true;
      if (gif && gif.x === x && gif.y === y) bezet = true;
      if (!bezet) return { x: x, y: y };
    }
    return { x: 0, y: 0 };
  }
  function legAppel() { appel = vrijVak(); }

  function loop(ts) {
    if (!laatste) laatste = ts;
    var dt = Math.min(90, ts - laatste); laatste = ts; acc += dt;
    if (!gedaan && acc >= snelheidMs) { acc = 0; stap(); }
    teken();
    raf = requestAnimationFrame(loop);
  }

  function stap() {
    dir = volgendeDir;
    var kop = { x: slang[0].x + dir.x, y: slang[0].y + dir.y };
    if (WRAP) { kop.x = (kop.x + B) % B; kop.y = (kop.y + H) % H; }
    else if (kop.x < 0 || kop.y < 0 || kop.x >= B || kop.y >= H) return eindig("tegen de muur");
    for (var i = 0; i < slang.length - 1; i++) {
      if (slang[i].x === kop.x && slang[i].y === kop.y) return eindig("in jezelf");
    }
    slang.unshift(kop);
    var groei = false;
    if (appel && kop.x === appel.x && kop.y === appel.y) { groei = true; score += 10; legAppel(); }
    if (GOUD && goud && kop.x === goud.x && kop.y === goud.y) { score += 30; groei = true; goud = null; }
    if (GIF && gif && kop.x === gif.x && kop.y === gif.y) return eindig("gif gegeten");
    if (!groei) slang.pop();
    if (GOUD) {
      if (goud) { goud.leeft--; if (goud.leeft <= 0) goud = null; }
      else if (Math.random() < 0.05 && slang.length > 3) { var gv = vrijVak(); goud = { x: gv.x, y: gv.y, leeft: 40 }; }
    }
    if (GIF && !gif && Math.random() < 0.08) gif = vrijVak();
    Speelhal.bezig(score);
  }

  function eindig(reden) {
    gedaan = true;
    Speelhal.klaar({ score: score, zetten: slang.length, gewonnen: score >= 50, detail: "lengte " + slang.length + ", " + reden });
  }

  function teken() {
    stift.fillStyle = "#0e1117"; stift.fillRect(0, 0, B * K, H * K);
    stift.strokeStyle = "rgba(255,255,255,0.04)"; stift.lineWidth = 1;
    for (var gx = 1; gx < B; gx++) { stift.beginPath(); stift.moveTo(gx * K, 0); stift.lineTo(gx * K, H * K); stift.stroke(); }
    for (var gy = 1; gy < H; gy++) { stift.beginPath(); stift.moveTo(0, gy * K); stift.lineTo(B * K, gy * K); stift.stroke(); }

    if (appel) { stift.fillStyle = "#ef4444"; stift.beginPath(); stift.arc(appel.x * K + K / 2, appel.y * K + K / 2, K * 0.32, 0, Math.PI * 2); stift.fill(); }
    if (GOUD && goud && goud.leeft > 0) {
      stift.fillStyle = "#fbbf24";
      var cx = goud.x * K + K / 2, cy = goud.y * K + K / 2, r = K * 0.36;
      stift.beginPath(); stift.moveTo(cx, cy - r); stift.lineTo(cx + r, cy); stift.lineTo(cx, cy + r); stift.lineTo(cx - r, cy); stift.closePath(); stift.fill();
    }
    if (GIF && gif) {
      stift.fillStyle = "#a855f7";
      var x2 = gif.x * K, y2 = gif.y * K;
      stift.beginPath(); stift.moveTo(x2 + K * 0.5, y2 + K * 0.16); stift.lineTo(x2 + K * 0.86, y2 + K * 0.82); stift.lineTo(x2 + K * 0.14, y2 + K * 0.82); stift.closePath(); stift.fill();
    }
    slang.forEach(function (s, i) {
      stift.fillStyle = i === 0 ? "#34d399" : "#2563eb";
      stift.fillRect(s.x * K + 1, s.y * K + 1, K - 2, K - 2);
    });
    stift.fillStyle = "#94a3b8"; stift.font = "14px system-ui, sans-serif";
    stift.fillText("Score " + score + "  Lengte " + slang.length, 10, H * K - 10);

    if (DONKER && slang.length) {
      var hx = slang[0].x * K + K / 2, hy = slang[0].y * K + K / 2;
      stift.save();
      var gr = stift.createRadialGradient(hx, hy, 24, hx, hy, 130);
      gr.addColorStop(0, "rgba(6,8,12,0)");
      gr.addColorStop(1, "rgba(6,8,12,0.98)");
      stift.fillStyle = gr; stift.fillRect(0, 0, B * K, H * K);
      stift.restore();
    }
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase(), d = null;
    if (k === "arrowup" || k === "w") d = { x: 0, y: -1 };
    else if (k === "arrowdown" || k === "s") d = { x: 0, y: 1 };
    else if (k === "arrowleft" || k === "a") d = { x: -1, y: 0 };
    else if (k === "arrowright" || k === "d") d = { x: 1, y: 0 };
    if (d && slang && !(d.x === -dir.x && d.y === -dir.y) && !(d.x === dir.x && d.y === dir.y)) volgendeDir = d;
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
