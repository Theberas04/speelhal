// Balanceren op een lijn: houd de bal in evenwicht met links en rechts.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 540;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var hoek, bal, score, klaar, beginTijd, doel = 25, gen = 0, laatste = 0, stuw = 0;
  var links = false, rechts = false;

  function nieuw() {
    hoek = 0.02; bal = 0; score = 0; klaar = false; beginTijd = Date.now(); stuw = 0;
    links = rechts = false;
    Speelhal.bezig(0); start();
  }

  function stap(dt) {
    stuw = (links ? -1 : 0) + (rechts ? 1 : 0);
    // de bal rolt naar de laagste kant; de speler duwt tegen
    bal += (hoek * 3.2 + stuw * 1.6) * dt;
    bal = Math.max(-1.4, Math.min(1.4, bal));
    // het gewicht van de bal laat de lat verder kantelen
    hoek += bal * 1.15 * dt;
    score += dt; Speelhal.bezig(Math.round(score * 10) / 10);
    if (score >= doel) return stop(true, "de bal bleef staan");
    if (Math.abs(hoek) > 0.42 || Math.abs(bal) > 1.25) return stop(false, "de bal viel eraf");
  }

  function teken() {
    ctx.fillStyle = "#1b2a4a"; ctx.fillRect(0, 0, B, H);
    var cx = B / 2, cy = H / 2, lengte = 240;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(hoek);
    ctx.fillStyle = "#c9d4e6";
    ctx.beginPath(); ctx.roundRect(-lengte / 2, -7, lengte, 14, 6); ctx.fill();
    ctx.fillStyle = "#8d9bb5"; ctx.fillRect(-lengte / 2, 6, lengte, 4);
    var bx = bal * (lengte / 2 - 16);
    ctx.fillStyle = "#ff7b54";
    ctx.beginPath(); ctx.arc(bx, -14, 14, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#d95a37";
    ctx.beginPath(); ctx.arc(bx - 3, -17, 3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.fillStyle = "#ffffff"; ctx.font = "700 22px system-ui"; ctx.textAlign = "center";
    ctx.fillText(Math.round(score) + "s / " + doel + "s", B / 2, 36);
    ctx.fillStyle = "#c9d4e6"; ctx.font = "600 14px system-ui";
    ctx.fillText("links / rechts om te sturen", B / 2, H - 22);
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

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") links = true;
    if (e.key === "ArrowRight") rechts = true;
  });
  document.addEventListener("keyup", function (e) {
    if (e.key === "ArrowLeft") links = false;
    if (e.key === "ArrowRight") rechts = false;
  });
  doek.addEventListener("pointerdown", function (e) {
    e.preventDefault();
    var r = doek.getBoundingClientRect();
    if ((e.clientX - r.left) < r.width / 2) links = true; else rechts = true;
  });
  doek.addEventListener("pointerup", function () { links = rechts = false; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
