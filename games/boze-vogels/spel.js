// Boze vogels: katapulteer vogels en laat de biggetjes omvallen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 640, H = 400, GROND = H - 22;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Sleep vanaf de katapult naar links en laat los om te schieten.";
  vlak.appendChild(klad);

  var kat = { x: 110, y: GROND - 62 };
  var vogel, blokken, biggen, beurten, slepen, sleep, klaar, raf = 0, laatste = 0;

  function nieuw() {
    blokken = []; biggen = [];
    beurten = 5; klaar = false; laatste = 0; slepen = false; sleep = null;
    bouwToren(440, 3);
    bouwToren(560, 2);
    biggen.push({ x: 460, y: GROND - 3 * 26 - 12, r: 12, geraakt: false });
    biggen.push({ x: 500, y: GROND - 3 * 26 - 12, r: 12, geraakt: false });
    biggen.push({ x: 560, y: GROND - 2 * 26 - 12, r: 12, geraakt: false });
    vogelKlaar();
    Speelhal.bezig(0);
    teken();
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(loop);
  }
  function bouwToren(x, hoogte) {
    for (var i = 0; i < hoogte; i++) blokken.push({ x: x - 44, y: GROND - (i + 1) * 26, w: 88, h: 26 });
  }
  function vogelKlaar() { vogel = { x: kat.x, y: kat.y, vx: 0, vy: 0, vliegt: false, r: 11 }; }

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
    if (!vogel.vliegt) return;
    vogel.vy += 0.32 * dt;
    vogel.x += vogel.vx * dt;
    vogel.y += vogel.vy * dt;
    for (var i = blokken.length - 1; i >= 0; i--) {
      var b = blokken[i];
      var nx = Math.max(b.x, Math.min(vogel.x, b.x + b.w));
      var ny = Math.max(b.y, Math.min(vogel.y, b.y + b.h));
      if ((vogel.x - nx) * (vogel.x - nx) + (vogel.y - ny) * (vogel.y - ny) < vogel.r * vogel.r) {
        blokken.splice(i, 1); vogel.vx *= 0.5; vogel.vy *= 0.4;
      }
    }
    biggen.forEach(function (p) {
      if (p.geraakt) return;
      var dx = vogel.x - p.x, dy = vogel.y - p.y;
      if (dx * dx + dy * dy < (p.r + vogel.r) * (p.r + vogel.r)) {
        p.geraakt = true;
        Speelhal.bezig(score());
        if (biggen.every(function (q) { return q.geraakt; })) einde(true);
      }
    });
    if (vogel.y > H + 30 || vogel.x > B + 30 || vogel.x < -30) volgendeBeurt();
  }
  function score() { return biggen.filter(function (p) { return p.geraakt; }).length * 25; }

  function volgendeBeurt() {
    beurten--;
    if (beurten <= 0) return einde(false);
    vogelKlaar();
  }
  function einde(gewonnen) {
    klaar = true;
    cancelAnimationFrame(raf);
    var sc = score() + (gewonnen ? beurten * 10 : 0);
    Speelhal.klaar({ score: sc, gewonnen: gewonnen, detail: biggen.filter(function (p) { return p.geraakt; }).length + " van 3 biggetjes geraakt" });
  }

  function teken() {
    stift.fillStyle = "#bfe3ff"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#8fd08a"; stift.fillRect(0, GROND, B, H - GROND);
    stift.fillStyle = "#7a5a34";
    stift.fillRect(kat.x - 5, kat.y, 10, GROND - kat.y);
    stift.fillRect(kat.x - 4, kat.y - 4, 8, 8);
    stift.fillStyle = "#9c6b3b";
    blokken.forEach(function (b) { stift.fillRect(b.x, b.y, b.w, b.h); stift.strokeStyle = "#6f4a24"; stift.strokeRect(b.x, b.y, b.w, b.h); });
    biggen.forEach(function (p) {
      stift.fillStyle = p.geraakt ? "#9aa7b8" : "#4caf50";
      stift.beginPath(); stift.arc(p.x, p.y, p.r, 0, Math.PI * 2); stift.fill();
      stift.fillStyle = p.geraakt ? "#c8d2de" : "#7ed17e";
      stift.beginPath(); stift.arc(p.x - 3, p.y - 2, 2.4, 0, Math.PI * 2); stift.fill();
      stift.beginPath(); stift.arc(p.x + 3, p.y - 2, 2.4, 0, Math.PI * 2); stift.fill();
    });
    stift.fillStyle = "#e23b3b";
    stift.beginPath(); stift.arc(vogel.x, vogel.y, vogel.r, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#f4b400";
    stift.beginPath(); stift.moveTo(vogel.x + vogel.r, vogel.y); stift.lineTo(vogel.x + vogel.r + 7, vogel.y + 3);
    stift.lineTo(vogel.x + vogel.r, vogel.y + 6); stift.closePath(); stift.fill();
    if (slepen && sleep) {
      stift.strokeStyle = "#333"; stift.beginPath();
      stift.moveTo(kat.x, kat.y); stift.lineTo(sleep.x, sleep.y); stift.stroke();
    }
    stift.fillStyle = "#33414f"; stift.font = "15px system-ui, sans-serif";
    stift.fillText("Vogels over: " + beurten, 12, 22);
  }

  function punt(e) {
    var r = doek.getBoundingClientRect();
    var p = e.touches ? e.touches[0] : e;
    return { x: (p.clientX - r.left) * B / r.width, y: (p.clientY - r.top) * H / r.height };
  }
  doek.addEventListener("pointerdown", function (e) {
    if (klaar || vogel.vliegt) return;
    slepen = true; sleep = punt(e); teken();
  });
  doek.addEventListener("pointermove", function (e) {
    if (!slepen) return;
    var q = punt(e);
    if (q.x > kat.x) q.x = kat.x;
    sleep = q; teken();
  });
  doek.addEventListener("pointerup", function () {
    if (!slepen) return;
    slepen = false;
    var dx = kat.x - sleep.x, dy = kat.y - sleep.y;
    var kracht = Math.min(1.6, Math.sqrt(dx * dx + dy * dy) / 90);
    if (kracht > 0.15) { vogel.vx = dx * 0.06 * kracht * 6; vogel.vy = dy * 0.06 * kracht * 6; vogel.vliegt = true; }
    sleep = null;
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
