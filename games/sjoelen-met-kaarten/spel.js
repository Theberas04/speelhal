// Sjoelen met kaarten: schuif je kaart in een poortje. Hoe hoger het poortje, hoe meer punten.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 380, H = 200, TURNS = 12, WAARDEN = [1, 2, 3, 4];
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = H;
  doek.style.cssText = "display:block;margin:0 auto;max-width:100%;height:auto;border-radius:12px;background:#123; touch-action:none;";
  doek.style.background = "#0f2a1d";
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad";
  klad.textContent = "Tik als de wijzer boven het poortje staat dat je wilt. Een poortje van 4 geeft 4 punten.";
  vlak.appendChild(klad);

  var marker, richting, punten, beurt, afgelopen, loopt, laatste, kaart;

  function nieuwKaart() { return (Math.random() < 0.5 ? "rood" : "zwart"); }
  function reset() {
    marker = 10; richting = 1; punten = 0; beurt = 0; afgelopen = false; kaart = nieuwKaart();
    laatste = performance.now(); Speelhal.bezig(0);
  }
  function stop() {
    if (afgelopen) return;
    beurt += 1;
    var zone = Math.min(3, Math.floor(marker / (W / 4)));
    punten += WAARDEN[zone];
    Speelhal.bezig(punten);
    if (beurt >= TURNS) return einde();
    kaart = nieuwKaart();
  }
  function einde() {
    if (afgelopen) return;
    afgelopen = true;
    Speelhal.klaar({ score: punten, tijdMs: 0, zetten: TURNS, gewonnen: punten >= 30, detail: punten + " punten met " + TURNS + " kaarten" });
  }
  function stap(dt) {
    if (afgelopen) return;
    marker += richting * (260 + beurt * 16) * dt;
    if (marker < 6) { marker = 6; richting = 1; }
    if (marker > W - 6) { marker = W - 6; richting = -1; }
  }
  function teken() {
    ctx.fillStyle = "#0f2a1d"; ctx.fillRect(0, 0, W, H);
    var breed = W / 4;
    var kleuren = ["#14532d", "#166534", "#15803d", "#22c55e"];
    for (var i = 0; i < 4; i++) {
      ctx.fillStyle = kleuren[i];
      ctx.fillRect(i * breed + 4, 40, breed - 8, H - 80);
      ctx.fillStyle = "#e2e8f0"; ctx.font = "bold 26px sans-serif"; ctx.textAlign = "center";
      ctx.fillText(WAARDEN[i], i * breed + breed / 2, H / 2 + 10);
    }
    ctx.fillStyle = "#f59e0b";
    ctx.beginPath(); ctx.moveTo(marker, 20); ctx.lineTo(marker - 9, 6); ctx.lineTo(marker + 9, 6); ctx.closePath(); ctx.fill();
    ctx.fillRect(marker - 2, 20, 4, 16);
    ctx.fillStyle = "#e2e8f0"; ctx.font = "bold 20px sans-serif"; ctx.textAlign = "left";
    ctx.fillText("Punten: " + punten, 12, 24);
    ctx.textAlign = "right"; ctx.fillText("Beurt " + (beurt + 1) + "/" + TURNS, W - 12, 24);
  }
  function lus() {
    if (!loopt) return;
    var nu = performance.now(), dt = Math.min(0.033, (nu - laatste) / 1000); laatste = nu;
    stap(dt); teken();
    requestAnimationFrame(lus);
  }
  function start() { if (loopt) return; loopt = true; laatste = performance.now(); requestAnimationFrame(lus); }
  doek.addEventListener("pointerdown", function () { stop(); });
  document.addEventListener("keydown", function (e) { if (e.key === " ") stop(); });
  window.spelOpnieuw = function () { reset(); start(); };
  reset(); start();
})();
