// Darten: 501: breng je score van 501 naar nul.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var START = 501;
  var B = 560, H = 380;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  c.style.cssText = "max-width:100%;height:auto;touch-action:none";
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad";
  klad.textContent = "Tik om te gooien als het vizier in de roos staat. Jij en de computer hebben elk drie pijlen per beurt.";
  vlak.appendChild(klad);
  var MX = B / 2, MY = H / 2;
  var cx = 0, cy = 0, richting = 1, richting2 = 1, klaar = false;
  var rest = START, compRest = START, dart = 0, raf = null, bezig = false;

  function puntenUit(dx, dy) {
    var a = Math.hypot(dx, dy), s = 180;
    return a > s ? 0 : a < 26 ? 50 : a < 80 ? 30 : a < 130 ? 20 : 10;
  }
  function lus() {
    if (klaar) return;
    cx += 4.5 * richting; if (cx > 180 || cx < -180) richting = -richting;
    cy += 3.2 * richting2; if (cy > 150 || cy < -150) richting2 = -richting2;
    teken(); raf = requestAnimationFrame(lus);
  }
  function teken() {
    ctx.fillStyle = "#eaf4ff"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.arc(MX, MY, 190, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#0f9d58"; ctx.beginPath(); ctx.arc(MX, MY, 180, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.arc(MX, MY, 130, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#0f9d58"; ctx.beginPath(); ctx.arc(MX, MY, 80, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(MX, MY, 26, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#1b1f2a"; ctx.lineWidth = 2;
    var px = MX + cx, py = MY + cy;
    ctx.beginPath(); ctx.moveTo(px - 14, py); ctx.lineTo(px + 14, py);
    ctx.moveTo(px, py - 14); ctx.lineTo(px, py + 14); ctx.stroke();
    ctx.fillStyle = "#1b1f2a"; ctx.font = "bold 18px system-ui, sans-serif";
    ctx.fillText("Jij " + rest + "  computer " + compRest, 16, 30);
    ctx.font = "14px system-ui, sans-serif";
    ctx.fillText("pijl " + (dart + 1) + " van 3", 16, H - 16);
  }
  function gooi() {
    if (klaar || bezig) return;
    var p = puntenUit(cx, cy);
    var nieuw = rest - p;
    if (nieuw < 0) { klad.textContent = "Overschot! Deze beurt telt niet mee."; rest = rest; }
    else rest = nieuw;
    dart++;
    Speelhal.bezig(rest);
    if (rest === 0) { klaar = true; teken(); return einde(true); }
    if (dart >= 3) { bezig = true; klad.textContent = "Nu gooit de computer..."; setTimeout(compBeurt, 700); }
    else klad.textContent = "Gooi pijl " + (dart + 1) + ".";
  }
  function compBeurt() {
    for (var i = 0; i < 3; i++) {
      var p = [0, 10, 10, 20, 20, 30, 50][Math.floor(Math.random() * 7)];
      var nieuw = compRest - p; if (nieuw >= 0) compRest = nieuw;
      if (compRest === 0) { klaar = true; teken(); return einde(false); }
    }
    if (compRest < 30) compRest += 20;
    dart = 0; bezig = false;
    klad.textContent = "Jouw beurt -- gooi als het vizier in de roos staat.";
    teken();
  }
  function einde(gewonnen) {
    klaar = true; cancelAnimationFrame(raf);
    if (gewonnen) klad.textContent = "Precies nul! Je wint met " + START + " darten.";
    else klad.textContent = "De computer heeft precies nul gehaald. Volgende keer beter!";
    Speelhal.klaar({ score: gewonnen ? 1 : 0, zetten: dart, gewonnen: gewonnen,
      detail: gewonnen ? "winst vanaf " + START : "computer won" });
  }
  function nieuw() {
    rest = START; compRest = START; dart = 0; klaar = false; bezig = false;
    cx = 0; cy = 0; klad.textContent = "Jouw beurt -- gooi als het vizier in de roos staat.";
    Speelhal.bezig(0);
    cancelAnimationFrame(raf); raf = requestAnimationFrame(lus);
  }
  c.addEventListener("click", gooi);
  window.spelOpnieuw = nieuw;
  nieuw();
})();
