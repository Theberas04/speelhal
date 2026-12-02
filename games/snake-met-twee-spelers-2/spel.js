// Snake met twee spelers
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var K = 24, B = 20, H = 15;
  var doek = document.createElement("canvas");
  doek.width = B * K; doek.height = H * K;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Speler 1: WASD (groen). Speler 2: pijltjes (blauw).";
  vlak.appendChild(klad);
  var slang1, slang2, d1, d2, v1, v2, appel, score1, score2, gedaan, raf = 0, laatste = 0, acc = 0, ms = 120;

  function nieuw() {
    slang1 = [{ x: 4, y: 7 }, { x: 3, y: 7 }, { x: 2, y: 7 }];
    slang2 = [{ x: 15, y: 7 }, { x: 16, y: 7 }, { x: 17, y: 7 }];
    d1 = { x: 1, y: 0 }; v1 = d1; d2 = { x: -1, y: 0 }; v2 = d2;
    score1 = 0; score2 = 0; gedaan = false; acc = 0;
    legAppel();
    Speelhal.bezig(0);
    laatste = 0;
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }

  function vrijVak() {
    for (var p = 0; p < 400; p++) {
      var x = Math.floor(Math.random() * B), y = Math.floor(Math.random() * H);
      var b = slang1.concat(slang2).some(function (s) { return s.x === x && s.y === y; });
      if (appel && appel.x === x && appel.y === y) b = true;
      if (!b) return { x: x, y: y };
    }
    return { x: 1, y: 1 };
  }
  function legAppel() { appel = vrijVak(); }

  function loop(ts) {
    if (!laatste) laatste = ts;
    var dt = Math.min(90, ts - laatste); laatste = ts; acc += dt;
    if (!gedaan && acc >= ms) { acc = 0; stap(); }
    teken();
    raf = requestAnimationFrame(loop);
  }

  function botst(slang, kop, ander) {
    if (kop.x < 0 || kop.y < 0 || kop.x >= B || kop.y >= H) return true;
    if (slang.some(function (s) { return s.x === kop.x && s.y === kop.y; })) return true;
    if (ander.some(function (s) { return s.x === kop.x && s.y === kop.y; })) return true;
    return false;
  }

  function stap() {
    d1 = v1; d2 = v2;
    var k1 = { x: slang1[0].x + d1.x, y: slang1[0].y + d1.y };
    var k2 = { x: slang2[0].x + d2.x, y: slang2[0].y + d2.y };
    var dood1 = botst(slang1.slice(0, -1), k1, slang2.slice(0, -1)) || (k1.x === k2.x && k1.y === k2.y);
    var dood2 = botst(slang2.slice(0, -1), k2, slang1.slice(0, -1)) || (k1.x === k2.x && k1.y === k2.y);
    if (dood1 || dood2) return eindig(dood1, dood2);
    slang1.unshift(k1); slang2.unshift(k2);
    var g1 = appel && k1.x === appel.x && k1.y === appel.y;
    var g2 = appel && k2.x === appel.x && k2.y === appel.y;
    if (g1) { score1 += 10; legAppel(); } else slang1.pop();
    if (g2) { score2 += 10; legAppel(); } else slang2.pop();
    Speelhal.bezig(Math.max(score1, score2));
  }

  function eindig(dood1, dood2) {
    gedaan = true;
    var winnaar = dood1 && dood2 ? 0 : (dood1 ? 2 : 1);
    Speelhal.klaar({
      score: winnaar === 1 ? 1 : 0, gewonnen: winnaar === 1,
      detail: winnaar === 0 ? "gelijkspel" : "speler " + winnaar + " wint (" + score1 + " - " + score2 + ")"
    });
  }

  function teken() {
    stift.fillStyle = "#0e1117"; stift.fillRect(0, 0, B * K, H * K);
    if (appel) { stift.fillStyle = "#ef4444"; stift.beginPath(); stift.arc(appel.x * K + K / 2, appel.y * K + K / 2, K * 0.32, 0, Math.PI * 2); stift.fill(); }
    slang1.forEach(function (s, i) { stift.fillStyle = i === 0 ? "#a7f3d0" : "#10b981"; stift.fillRect(s.x * K + 1, s.y * K + 1, K - 2, K - 2); });
    slang2.forEach(function (s, i) { stift.fillStyle = i === 0 ? "#bfdbfe" : "#2563eb"; stift.fillRect(s.x * K + 1, s.y * K + 1, K - 2, K - 2); });
    stift.fillStyle = "#94a3b8"; stift.font = "14px system-ui, sans-serif";
    stift.fillText("Speler 1: " + score1 + "    Speler 2: " + score2, 10, H * K - 10);
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "w") v1 = { x: 0, y: -1 }; else if (k === "s") v1 = { x: 0, y: 1 };
    else if (k === "a") v1 = { x: -1, y: 0 }; else if (k === "d") v1 = { x: 1, y: 0 };
    else if (k === "arrowup") v2 = { x: 0, y: -1 }; else if (k === "arrowdown") v2 = { x: 0, y: 1 };
    else if (k === "arrowleft") v2 = { x: -1, y: 0 }; else if (k === "arrowright") v2 = { x: 1, y: 0 };
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
