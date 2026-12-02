// Drumstel: tik de trommels op het ritme.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var P = 4, B = 360, H = 460, padB = B / P;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik de trommel aan die oplicht, precies op het ritme.";
  vlak.appendChild(klad);

  var actief, score, tijd, klaar, raf = 0, laatste = 0, teller, tempo, klop;

  function nieuw() {
    actief = -1; score = 0; tijd = 45000; klaar = false; laatste = 0; teller = 0; tempo = 55; klop = 0;
    Speelhal.bezig(0); teken();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }

  function loop(ts) {
    if (klaar) return;
    if (!laatste) laatste = ts;
    var dt = Math.min(60, ts - laatste); laatste = ts;
    tijd -= dt;
    if (tijd <= 0) { tijd = 0; einde(); return; }
    teller -= dt;
    if (teller <= 0) { actief = Math.floor(Math.random() * P); teller = tempo; klop++; if (klop % 8 === 0) tempo = Math.max(30, tempo - 4); }
    Speelhal.bezig(score);
    teken();
    raf = requestAnimationFrame(loop);
  }
  function einde() { klaar = true; cancelAnimationFrame(raf); Speelhal.klaar({ score: score, gewonnen: score >= 20, detail: score + " tikken goed" }); }

  function tik(pad) {
    if (klaar) return;
    if (pad === actief) { score++; actief = -1; Speelhal.bezig(score); }
    else { score = Math.max(0, score - 1); }
  }

  function teken() {
    stift.fillStyle = "#161a24"; stift.fillRect(0, 0, B, H);
    for (var i = 0; i < P; i++) {
      var x = i * padB + 8, y = H - 200;
      stift.fillStyle = i === actief ? "#f4c020" : "#2c3346";
      stift.beginPath(); stift.arc(x + padB / 2 - 8, y + 70, padB / 2 - 12, 0, Math.PI * 2); stift.fill();
      stift.fillStyle = "#3a4256"; stift.fillRect(x + padB / 2 - 14, y + 70, 28, 110);
      stift.fillStyle = "#20263a"; stift.beginPath(); stift.ellipse(x + padB / 2 - 8, y, padB / 2 - 16, 14, 0, 0, Math.PI * 2); stift.fill();
    }
    stift.fillStyle = "#fff"; stift.font = "bold 20px system-ui, sans-serif";
    stift.fillText("Score " + score, 14, 30);
    stift.font = "16px system-ui, sans-serif";
    stift.fillText("Tijd " + Math.ceil(tijd / 1000) + "s", 14, 54);
  }

  doek.addEventListener("pointerdown", function (e) {
    var r = doek.getBoundingClientRect();
    tik(Math.floor((e.clientX - r.left) / r.width * P));
  });
  document.addEventListener("keydown", function (e) { if (e.key >= "1" && e.key <= "4") tik(Number(e.key) - 1); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
