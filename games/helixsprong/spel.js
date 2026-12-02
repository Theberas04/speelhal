// Helixsprong: laat de bal door de draaiende torens vallen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 360, H = 560, X = B / 2;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Draai de toren met de pijltjes of door te slepen, zodat de bal door de gaten valt.";
  vlak.appendChild(klad);

  var bal, ringen, rot, draai, score, klaar, raf = 0, laatste = 0, sleepX;

  function nieuw() {
    bal = { y: 60, vy: 0 };
    rot = 0; draai = 0; score = 0; klaar = false; laatste = 0; sleepX = null;
    ringen = [];
    for (var i = 0; i < 8; i++) ringen.push({ y: 180 + i * 90, gat: Math.random() * Math.PI * 2, dik: 16, gepasseerd: false });
    Speelhal.bezig(0); teken();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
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
    rot += draai * dt;
    draai *= 0.985;
    if (bal.vy < 6) bal.vy += 0.18 * dt;
    var vorig = bal.y;
    bal.y += bal.vy * dt;
    ringen.forEach(function (r) {
      if (r.gepasseerd) return;
      if (vorig < r.y && bal.y >= r.y) {
        var gatX = X + Math.sin(r.gat + rot) * 150;
        if (Math.abs(X - gatX) < 34) { r.gepasseerd = true; }
        else { bal.y = r.y - 8; bal.vy = -1; }
      }
    });
    if (bal.y > H) {
      score += 10; Speelhal.bezig(score);
      bal.y = 60; bal.vy = 0;
      ringen = [];
      for (var i = 0; i < 8; i++) ringen.push({ y: 180 + i * 90, gat: Math.random() * Math.PI * 2, dik: 16, gepasseerd: false });
      draai += 0.1;
    }
  }

  function teken() {
    stift.fillStyle = "#101826"; stift.fillRect(0, 0, B, H);
    ringen.forEach(function (r) {
      stift.fillStyle = "#3b4a63";
      var gatX = X + Math.sin(r.gat + rot) * 150;
      var gx0 = gatX - 34, gx1 = gatX + 34;
      stift.fillRect(30, r.y - 8, Math.max(0, gx0 - 30), 16);
      if (gx1 < B - 30) stift.fillRect(gx1, r.y - 8, B - 30 - gx1, 16);
    });
    stift.fillStyle = "#0f9d58";
    stift.beginPath(); stift.arc(X, bal.y, 14, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "rgba(255,255,255,0.35)";
    stift.beginPath(); stift.arc(X - 4, bal.y - 4, 5, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#fff"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Score " + score, 14, 30);
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") draai -= 0.16;
    else if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") draai += 0.16;
  });
  doek.addEventListener("pointerdown", function (e) { sleepX = e.clientX; });
  doek.addEventListener("pointermove", function (e) {
    if (sleepX === null) return;
    draai += (e.clientX - sleepX) * 0.02; sleepX = e.clientX;
  });
  doek.addEventListener("pointerup", function () { sleepX = null; });
  doek.addEventListener("pointercancel", function () { sleepX = null; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
