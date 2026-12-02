// Slee van de berg -- glijd naar beneden en ontwijk de bomen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var THEMA = "sneeuw";
  var HINT = "Pijltjes of veeg over het scherm om te sturen.";
  var SNELHEID = 5;

  var B = 360, H = 520;
  var canvas = document.createElement("canvas");
  canvas.width = B; canvas.height = H;
  canvas.style.width = "min(360px, 92vw)";
  canvas.style.height = "auto";
  canvas.style.touchAction = "none";
  vlak.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  var kop = document.createElement("p");
  kop.className = "klad"; kop.textContent = HINT;
  vlak.appendChild(kop);

  var speler, doelX, hindernissen, score, klaar, loop, vorige, teller, startTijd;

  function nieuw() {
    speler = { x: B / 2, y: H - 74, w: 34, h: 46 };
    doelX = speler.x; hindernissen = []; score = 0; klaar = false; teller = 0;
    startTijd = Date.now();
    Speelhal.bezig(0);
    if (loop) cancelAnimationFrame(loop);
    vorige = performance.now();
    loop = requestAnimationFrame(stap);
  }

  function spawn() {
    var r = 15 + Math.random() * 13;
    hindernissen.push({ x: 24 + Math.random() * (B - 48), y: -50, r: r });
  }

  function stap(nu) {
    if (klaar) return;
    var dt = Math.min(34, nu - vorige) / 16.7;
    vorige = nu; teller += dt;
    if (teller > 24) { teller = 0; if (hindernissen.length < 16) spawn(); }
    speler.x += (doelX - speler.x) * 0.22;
    speler.x = Math.max(22, Math.min(B - 22, speler.x));
    var s = SNELHEID * dt;
    for (var i = 0; i < hindernissen.length; i++) hindernissen[i].y += s;
    hindernissen = hindernissen.filter(function (o) { return o.y < H + 60; });
    score += dt * 0.35;
    Speelhal.bezig(Math.floor(score));
    for (var i = 0; i < hindernissen.length; i++) {
      var o = hindernissen[i];
      if (Math.abs(o.x - speler.x) < o.r + speler.w / 2 - 6 &&
          Math.abs(o.y - speler.y) < o.r + speler.h / 2 - 6) { val(); return; }
    }
    teken();
    loop = requestAnimationFrame(stap);
  }

  function teken() {
    ctx.clearRect(0, 0, B, H);
    ctx.fillStyle = THEMA === "weg" ? "#3f4552" : (THEMA === "ski" ? "#e0edff" : "#eef6ff");
    ctx.fillRect(0, 0, B, H);
    if (THEMA === "weg") {
      ctx.fillStyle = "#e5e7eb";
      var start = (score * SNELHEID * 3) % 80;
      for (var y = -start; y < H; y += 80) { ctx.fillRect(B / 2 - 4, y, 8, 42); }
    }
    for (var i = 0; i < hindernissen.length; i++) {
      var o = hindernissen[i];
      if (THEMA === "weg") {
        ctx.fillStyle = "#ef4444";
        ctx.fillRect(o.x - o.r, o.y - 26, o.r * 2, 52);
      } else {
        ctx.fillStyle = "#8b5e34";
        ctx.fillRect(o.x - 4, o.y + 4, 8, 16);
        ctx.beginPath();
        ctx.moveTo(o.x, o.y - 24);
        ctx.lineTo(o.x - o.r, o.y + 10);
        ctx.lineTo(o.x + o.r, o.y + 10);
        ctx.closePath();
        ctx.fillStyle = "#15803d";
        ctx.fill();
      }
    }
    if (THEMA === "weg") {
      ctx.fillStyle = "#2563eb";
      ctx.fillRect(speler.x - speler.w / 2, speler.y - speler.h / 2, speler.w, speler.h);
      ctx.fillStyle = "#bfdbfe";
      ctx.fillRect(speler.x - speler.w / 2 + 5, speler.y - speler.h / 2 + 7, speler.w - 10, 12);
    } else {
      ctx.beginPath();
      ctx.ellipse(speler.x, speler.y, speler.w / 2, speler.h / 2, 0, 0, Math.PI * 2);
      ctx.fillStyle = THEMA === "ski" ? "#1d4ed8" : "#c2410c";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(speler.x, speler.y - 4, 6, 0, Math.PI * 2);
      ctx.fillStyle = "#fde68a";
      ctx.fill();
    }
  }

  function val() {
    klaar = true;
    if (loop) cancelAnimationFrame(loop);
    Speelhal.klaar({
      score: Math.floor(score),
      tijdMs: Date.now() - startTijd,
      gewonnen: false,
      detail: "je kwam tot " + Math.floor(score) + " meter"
    });
  }

  function naarCanvas(cx) {
    var r = canvas.getBoundingClientRect();
    doelX = Math.max(22, Math.min(B - 22, (cx - r.left) / r.width * B));
  }
  canvas.addEventListener("pointerdown", function (e) { naarCanvas(e.clientX); });
  canvas.addEventListener("pointermove", function (e) { if (e.buttons) naarCanvas(e.clientX); });
  canvas.addEventListener("touchmove", function (e) { naarCanvas(e.touches[0].clientX); e.preventDefault(); }, { passive: false });
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") doelX = Math.max(22, doelX - 40);
    else if (e.key === "ArrowRight") doelX = Math.min(B - 22, doelX + 40);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
