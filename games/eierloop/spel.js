// Eierloop: loop met het ei op de lepel naar de finish zonder te morsen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 460;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var x, tempo, wankel, score, klaar, beginTijd, gen = 0, laatste = 0, loop;
  var doel = 1;

  function nieuw() {
    x = 30; tempo = 0; wankel = 0; loop = false;
    klaar = false; beginTijd = Date.now();
    Speelhal.bezig(0); start();
  }

  function stap(dt) {
    if (loop) tempo = Math.min(1, tempo + dt * 1.4);
    else tempo = Math.max(0, tempo - dt * 1.2);
    x += tempo * 130 * dt;
    wankel += (tempo - 0.45) * 0.9 * dt;
    if (!loop) wankel -= 0.6 * dt;
    if (wankel < 0) wankel = 0;
    score = Math.round((x - 30) / (B - 90) * 100);
    Speelhal.bezig(score);
    if (wankel > 1) return stop(false, "het ei viel van de lepel");
    if (x >= B - 60) return stop(true, "bij de finish");
  }

  function teken() {
    ctx.fillStyle = "#eaf5e0"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#7c9a4f"; ctx.fillRect(0, H - 90, B, 90);
    ctx.fillStyle = "#1b1f2a"; ctx.fillRect(B - 54, H - 200, 6, 110);
    for (var r = 0; r < 4; r++) for (var k = 0; k < 4; k++) {
      ctx.fillStyle = (r + k) % 2 ? "#1b1f2a" : "#ffffff";
      ctx.fillRect(B - 48 + k * 13, H - 200 + r * 13, 13, 13);
    }
    ctx.fillStyle = "#f2c14e";
    ctx.beginPath(); ctx.arc(x, H - 130, 15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#2b3a55";
    ctx.beginPath(); ctx.roundRect(x - 9, H - 118, 18, 30, 6); ctx.fill();
    ctx.fillStyle = "#111";
    ctx.beginPath(); ctx.arc(x - 5, H - 134, 2.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 5, H - 134, 2.2, 0, Math.PI * 2); ctx.fill();
    // de lepel met het ei
    var tilt = wankel * 0.7 - 0.05;
    ctx.save(); ctx.translate(x + 22, H - 120); ctx.rotate(tilt);
    ctx.strokeStyle = "#9aa0ab"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(14, 0); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(16, 0, 12, 7, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = "#f4f0e0";
    ctx.beginPath(); ctx.ellipse(16, -2, 8, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    // wankelbalk
    ctx.fillStyle = "#e6e8f0"; ctx.fillRect(30, H - 40, B - 60, 14);
    ctx.fillStyle = wankel > 0.7 ? "#e05252" : "#eab308";
    ctx.fillRect(30, H - 40, (B - 60) * Math.min(1, wankel), 14);
    ctx.fillStyle = "#1b1f2a"; ctx.font = "700 20px system-ui"; ctx.textAlign = "center";
    ctx.fillText("voortgang " + score + "%", B / 2, 34);
    ctx.font = "600 14px system-ui";
    ctx.fillText(loop ? "laat los om te herstellen" : "hou vast om te lopen", B / 2, 56);
  }

  function stop(gewonnen, detail) {
    if (klaar) return; klaar = true;
    Speelhal.klaar({ score: gewonnen ? Math.max(0, 6000 - (Date.now() - beginTijd)) : score,
      tijdMs: Date.now() - beginTijd, gewonnen: gewonnen, detail: detail });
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

  document.addEventListener("keydown", function (e) { if (e.key === "ArrowRight" || e.key === " ") loop = true; });
  document.addEventListener("keyup", function (e) { if (e.key === "ArrowRight" || e.key === " ") loop = false; });
  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); loop = true; });
  doek.addEventListener("pointerup", function () { loop = false; });
  void doel;

  window.spelOpnieuw = nieuw;
  nieuw();
})();
