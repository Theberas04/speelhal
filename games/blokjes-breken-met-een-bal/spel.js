// Blokjes breken met een bal -- klassiek batje-en-bal.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 380, H = 460, RIJEN = 5, KOLOMMEN = 7;
  var canvas = document.createElement("canvas");
  canvas.width = B; canvas.height = H;
  canvas.style.width = "min(380px, 94vw)"; canvas.style.height = "auto";
  canvas.style.touchAction = "none";
  vlak.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  var kop = document.createElement("p");
  kop.className = "klad";
  kop.textContent = "Beweeg met je vinger of de pijltjes om de bal terug te kaatsen.";
  vlak.appendChild(kop);

  var bat, bal, blokken, score, levens, klaar, loop, vorige, doelX, startTijd;
  var BW = (B - 40) / KOLOMMEN, BH = 22;

  function nieuw() {
    bat = { x: B / 2, y: H - 30, w: 84, h: 12 };
    doelX = bat.x;
    bal = { x: B / 2, y: H - 60, vx: 3.2, vy: -3.6, r: 7 };
    blokken = [];
    for (var r = 0; r < RIJEN; r++) for (var c = 0; c < KOLOMMEN; c++)
      blokken.push({ x: 20 + c * BW, y: 50 + r * (BH + 6), w: BW - 4, h: BH, levend: true });
    score = 0; levens = 3; klaar = false; startTijd = Date.now();
    Speelhal.bezig(0);
    if (loop) cancelAnimationFrame(loop);
    vorige = performance.now();
    loop = requestAnimationFrame(stap);
  }

  function stap(nu) {
    if (klaar) return;
    var dt = Math.min(34, nu - vorige) / 16.7; vorige = nu;
    bat.x += (doelX - bat.x) * 0.3;
    bat.x = Math.max(bat.w / 2, Math.min(B - bat.w / 2, bat.x));
    bal.x += bal.vx * dt; bal.y += bal.vy * dt;
    if (bal.x < bal.r) { bal.x = bal.r; bal.vx = Math.abs(bal.vx); }
    if (bal.x > B - bal.r) { bal.x = B - bal.r; bal.vx = -Math.abs(bal.vx); }
    if (bal.y < bal.r) { bal.y = bal.r; bal.vy = Math.abs(bal.vy); }
    if (bal.y > bat.y - bal.r && bal.y < bat.y + bat.h && Math.abs(bal.x - bat.x) < bat.w / 2 + bal.r && bal.vy > 0) {
      bal.vy = -Math.abs(bal.vy) - 0.1; bal.vx += (bal.x - bat.x) / bat.w * 2;
    }
    for (var i = 0; i < blokken.length; i++) {
      var b = blokken[i];
      if (!b.levend) continue;
      if (bal.x > b.x - bal.r && bal.x < b.x + b.w + bal.r && bal.y > b.y - bal.r && bal.y < b.y + b.h + bal.r) {
        b.levend = false; bal.vy = -bal.vy; score += 10; Speelhal.bezig(score);
      }
    }
    if (bal.y > H + 20) {
      levens--;
      if (levens <= 0) { val(false); return; }
      bal.x = B / 2; bal.y = H - 60; bal.vx = 3.2; bal.vy = -3.6; doelX = bat.x;
    }
    if (!blokken.some(function (b) { return b.levend; })) { val(true); return; }
    teken();
    loop = requestAnimationFrame(stap);
  }

  function teken() {
    ctx.clearRect(0, 0, B, H);
    ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, B, H);
    var kleuren = ["#ef4444", "#f59e0b", "#22c55e", "#3b82f6", "#a855f7"];
    for (var i = 0; i < blokken.length; i++) {
      var b = blokken[i];
      if (!b.levend) continue;
      ctx.fillStyle = kleuren[Math.floor(b.y / (BH + 6)) % kleuren.length];
      ctx.fillRect(b.x, b.y, b.w, b.h);
    }
    ctx.fillStyle = "#e5e7eb";
    ctx.fillRect(bat.x - bat.w / 2, bat.y, bat.w, bat.h);
    ctx.beginPath(); ctx.arc(bal.x, bal.y, bal.r, 0, Math.PI * 2); ctx.fillStyle = "#fde047"; ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "16px system-ui";
    ctx.fillText("Levens: " + levens, 12, 24);
  }

  function val(gewonnen) {
    klaar = true;
    if (loop) cancelAnimationFrame(loop);
    Speelhal.klaar({
      score: score,
      tijdMs: Date.now() - startTijd,
      gewonnen: gewonnen,
      detail: gewonnen ? "alle blokjes weg" : "de bal viel"
    });
  }

  function naarCanvas(cx) {
    var r = canvas.getBoundingClientRect();
    doelX = Math.max(bat.w / 2, Math.min(B - bat.w / 2, (cx - r.left) / r.width * B));
  }
  canvas.addEventListener("pointerdown", function (e) { naarCanvas(e.clientX); });
  canvas.addEventListener("pointermove", function (e) { if (e.buttons) naarCanvas(e.clientX); });
  canvas.addEventListener("touchmove", function (e) { naarCanvas(e.touches[0].clientX); e.preventDefault(); }, { passive: false });
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") doelX = Math.max(bat.w / 2, doelX - 40);
    else if (e.key === "ArrowRight") doelX = Math.min(B - bat.w / 2, doelX + 40);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
