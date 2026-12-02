// Motorcross -- spring over de stenen en blijf op de motor.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 380, H = 460, GROND = H - 80;
  var canvas = document.createElement("canvas");
  canvas.width = B; canvas.height = H;
  canvas.style.width = "min(380px, 94vw)"; canvas.style.height = "auto";
  canvas.style.touchAction = "none";
  vlak.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  var kop = document.createElement("p");
  kop.className = "klad";
  kop.textContent = "Tik of druk op de pijl omhoog om te springen.";
  vlak.appendChild(kop);

  var fiets, vy, opGrond, stenen, score, klaar, loop, vorige, teller, startTijd;

  function nieuw() {
    fiets = { x: 96, y: GROND };
    vy = 0; opGrond = true; stenen = []; score = 0; klaar = false; teller = 40;
    startTijd = Date.now();
    Speelhal.bezig(0);
    if (loop) cancelAnimationFrame(loop);
    vorige = performance.now();
    loop = requestAnimationFrame(stap);
  }

  function spring() { if (!klaar && opGrond) { vy = -13; opGrond = false; } }

  function stap(nu) {
    if (klaar) return;
    var dt = Math.min(34, nu - vorige) / 16.7; vorige = nu; teller += dt;
    vy += 0.72; fiets.y += vy;
    if (fiets.y >= GROND) { fiets.y = GROND; vy = 0; opGrond = true; }
    var s = 6 * dt;
    if (teller > 42) { teller = 0; stenen.push({ x: B + 30, h: 22 + Math.random() * 16 }); }
    for (var i = 0; i < stenen.length; i++) stenen[i].x -= s;
    stenen = stenen.filter(function (o) { return o.x > -40; });
    score += dt * 0.4;
    Speelhal.bezig(Math.floor(score));
    for (var i = 0; i < stenen.length; i++) {
      var o = stenen[i];
      if (Math.abs(o.x - fiets.x) < 26 && fiets.y > GROND - o.h + 6) { val(); return; }
    }
    teken();
    loop = requestAnimationFrame(stap);
  }

  function teken() {
    ctx.clearRect(0, 0, B, H);
    ctx.fillStyle = "#cfe3ff"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#8b5e34"; ctx.fillRect(0, GROND, B, H - GROND);
    ctx.fillStyle = "#a06a3b"; ctx.fillRect(0, GROND, B, 8);
    for (var i = 0; i < stenen.length; i++) {
      var o = stenen[i];
      ctx.beginPath();
      ctx.moveTo(o.x - 18, GROND);
      ctx.lineTo(o.x, GROND - o.h);
      ctx.lineTo(o.x + 18, GROND);
      ctx.closePath();
      ctx.fillStyle = "#6b7280"; ctx.fill();
    }
    var y = fiets.y;
    ctx.beginPath(); ctx.arc(fiets.x - 12, y - 4, 11, 0, Math.PI * 2); ctx.fillStyle = "#1f2937"; ctx.fill();
    ctx.beginPath(); ctx.arc(fiets.x + 12, y - 4, 11, 0, Math.PI * 2); ctx.fillStyle = "#1f2937"; ctx.fill();
    ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 5; ctx.beginPath();
    ctx.moveTo(fiets.x - 12, y - 4); ctx.lineTo(fiets.x, y - 26); ctx.lineTo(fiets.x + 12, y - 4); ctx.stroke();
    ctx.beginPath(); ctx.arc(fiets.x, y - 30, 7, 0, Math.PI * 2); ctx.fillStyle = "#fde68a"; ctx.fill();
  }

  function val() {
    klaar = true;
    if (loop) cancelAnimationFrame(loop);
    Speelhal.klaar({
      score: Math.floor(score),
      tijdMs: Date.now() - startTijd,
      gewonnen: false,
      detail: "je reed " + Math.floor(score) + " meter"
    });
  }

  canvas.addEventListener("pointerdown", function () { spring(); });
  document.addEventListener("keydown", function (e) { if (e.key === "ArrowUp" || e.key === " ") spring(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
