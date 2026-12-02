// Spring omhoog: klim van platform naar platform zo hoog als je kunt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 400, H = 520;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Pijltjes links en rechts, of tik links of rechts van het mannetje.";
  vlak.appendChild(klad);

  var speler, platforms, links, rechts, klaar, raf = 0, laatste = 0, hoogte, punten;

  function nieuw() {
    speler = { x: B / 2, y: H - 90, vy: -12 };
    platforms = [];
    for (var i = 0; i < 10; i++) platforms.push({ x: 30 + Math.random() * (B - 110), y: H - 40 - i * 58, w: 78, h: 13 });
    links = false; rechts = false; klaar = false; laatste = 0; hoogte = 0; punten = 0;
    Speelhal.bezig(0);
    teken();
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(loop);
  }

  function loop(ts) {
    if (klaar) return;
    if (!laatste) laatste = ts;
    var dt = Math.min(40, ts - laatste) / 16.67; laatste = ts;
    stap(dt);
    if (klaar) return;
    teken();
    raf = requestAnimationFrame(loop);
  }

  function stap(dt) {
    speler.x += ((rechts ? 1 : 0) - (links ? 1 : 0)) * 5 * dt;
    if (speler.x < 16) speler.x = B - 16;
    if (speler.x > B - 16) speler.x = 16;
    var vorig = speler.y;
    speler.vy += 0.42 * dt;
    speler.y += speler.vy * dt;

    if (speler.vy > 0) {
      platforms.forEach(function (p) {
        if (speler.x > p.x - 12 && speler.x < p.x + p.w + 12 && vorig <= p.y && speler.y >= p.y && speler.y < p.y + 24) {
          speler.vy = -12.5;
        }
      });
    }
    if (speler.y < H * 0.45) {
      var d = H * 0.45 - speler.y;
      speler.y = H * 0.45;
      platforms.forEach(function (p) { p.y += d; });
      hoogte += d;
    }
    var boven = platforms.reduce(function (m, p) { return Math.min(m, p.y); }, H);
    platforms.forEach(function (p) {
      if (p.y > H + 20) { p.y = boven - 58 - Math.random() * 40; p.x = 30 + Math.random() * (B - 110); }
    });
    punten = Math.floor(hoogte / 6);
    Speelhal.bezig(punten);
    if (speler.y > H + 20) { klaar = true; Speelhal.klaar({ score: punten, gewonnen: false, detail: "hoogte " + Math.floor(hoogte / 10) + " meter" }); }
  }

  function teken() {
    stift.fillStyle = "#eaf6ff"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#7cc47f";
    platforms.forEach(function (p) { stift.beginPath(); if (stift.roundRect) stift.roundRect(p.x, p.y, p.w, p.h, 6); else stift.rect(p.x, p.y, p.w, p.h); stift.fill(); });
    stift.fillStyle = "#2f6ed4";
    stift.beginPath(); stift.arc(speler.x, speler.y, 14, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#fff";
    stift.beginPath(); stift.arc(speler.x - 5, speler.y - 3, 3, 0, Math.PI * 2); stift.fill();
    stift.beginPath(); stift.arc(speler.x + 5, speler.y - 3, 3, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#1b1f2a"; stift.font = "bold 16px system-ui, sans-serif";
    stift.fillText("Hoogte " + punten + " m", 12, 24);
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowleft" || k === "a") links = true;
    if (k === "arrowright" || k === "d") rechts = true;
  });
  document.addEventListener("keyup", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowleft" || k === "a") links = false;
    if (k === "arrowright" || k === "d") rechts = false;
  });
  doek.addEventListener("pointerdown", function (e) {
    var r = doek.getBoundingClientRect();
    var x = (e.clientX - r.left) * B / r.width;
    if (x < speler.x) links = true; else rechts = true;
  });
  doek.addEventListener("pointerup", function () { links = false; rechts = false; });
  doek.addEventListener("pointercancel", function () { links = false; rechts = false; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
