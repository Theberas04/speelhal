// Hoepel draaien: houd de hoepel zo lang mogelijk draaiend met korte tikjes.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 460;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var snelheid, score, klaar, beginTijd, doel = 20, gen = 0, laatste = 0, hoek;

  function nieuw() {
    snelheid = 0.6; score = 0; klaar = false; beginTijd = Date.now(); hoek = 0;
    Speelhal.bezig(0); start();
  }

  function tik() {
    if (klaar) return;
    snelheid = Math.min(1.6, snelheid + 0.22);
  }

  function stap(dt) {
    snelheid -= 0.14 * dt;
    hoek += snelheid * 6 * dt;
    score += dt; Speelhal.bezig(Math.round(score * 10) / 10);
    if (snelheid <= 0) return stop(false, "de hoepel viel om");
    if (score >= doel) return stop(true, "de hoepel bleef " + doel + " seconden draaien");
  }

  function teken() {
    ctx.fillStyle = "#fdf3d8"; ctx.fillRect(0, 0, B, H);
    var cx = B / 2, cy = H / 2 - 10, rx = 90, ry = 120;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(hoek * 0.15);
    ctx.strokeStyle = "#e0662f"; ctx.lineWidth = 12;
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "#f6c445"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    // het meisje in de hoepel
    ctx.fillStyle = "#2b3a55";
    ctx.beginPath(); ctx.arc(cx, cy - 40, 16, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#e0662f";
    ctx.beginPath(); ctx.roundRect(cx - 10, cy - 24, 20, 40, 6); ctx.fill();
    ctx.fillStyle = "#111";
    ctx.beginPath(); ctx.arc(cx - 5, cy - 44, 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + 5, cy - 44, 2.4, 0, Math.PI * 2); ctx.fill();
    // toerentalbalk
    ctx.fillStyle = "#e6e8f0"; ctx.fillRect(30, H - 40, B - 60, 16);
    ctx.fillStyle = snelheid > 0.35 ? "#0f9d58" : "#e05252";
    ctx.fillRect(30, H - 40, (B - 60) * Math.min(1, snelheid / 1.6), 16);
    ctx.fillStyle = "#1b1f2a"; ctx.font = "700 20px system-ui"; ctx.textAlign = "center";
    ctx.fillText(Math.floor(score) + "s / " + doel + "s", B / 2, 34);
  }

  function stop(gewonnen, detail) {
    if (klaar) return; klaar = true;
    Speelhal.klaar({ score: Math.round(score * 10) / 10, tijdMs: Date.now() - beginTijd,
      gewonnen: gewonnen, detail: detail });
  }

  function start() {
    laatste = 0; var mijn = ++gen;
    requestAnimationFrame(function lus(nu) {
      if (mijn !== gen || klaar) return;
      if (!laatste) laatste = nu;
      var dt = Math.min(0.04, (nu - laatste) / 1000); laatste = nu;
      stap(dt); teken();
      requestAnimationFrame(lus);
    });
  }

  document.addEventListener("keydown", function (e) { if (e.key === " ") tik(); });
  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); tik(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
