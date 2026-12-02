// Kanonschot: mik het kanon en raak het kasteel met zo weinig schoten.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 540;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var kanon = { x: 46, y: H - 40 }, kasteel, kogel, schoten, raak, klaar, beginTijd, gen = 0, laatste = 0;
  var richten, richtpunt, maxSchoten = 5, wacht = 0;

  function nieuw() {
    kasteel = { x: B - 70, y: H - 150, b: 90, h: 120 };
    kogel = null; schoten = 0; raak = 0; klaar = false; beginTijd = Date.now();
    richten = false; richtpunt = null; wacht = 0;
    Speelhal.bezig(0); start();
  }

  function punt(e) {
    var r = doek.getBoundingClientRect();
    return { x: (e.clientX - r.left) * B / r.width, y: (e.clientY - r.top) * H / r.height };
  }

  function schiet() {
    if (klaar || kogel || schoten >= maxSchoten || !richtpunt) return;
    var dx = (richtpunt.x - kanon.x) / B, dy = (richtpunt.y - kanon.y) / H;
    var kracht = 620;
    kogel = { x: kanon.x, y: kanon.y, vx: dx * kracht, vy: dy * kracht };
    schoten++;
  }

  function stap(dt) {
    if (!kogel) return;
    kogel.vy += 900 * dt;
    kogel.x += kogel.vx * dt; kogel.y += kogel.vy * dt;
    if (kogel.x > kasteel.x - kasteel.b / 2 && kogel.x < kasteel.x + kasteel.b / 2 &&
        kogel.y > kasteel.y && kogel.y < kasteel.y + kasteel.h) {
      raak++; Speelhal.bezig(raak * 10); kogel = null;
      if (raak >= 1) return stop(true, "het kasteel geraakt in " + schoten + " schoten");
      if (schoten >= maxSchoten) return stop(false, "geen schoten meer");
      wacht = 0.6; return;
    }
    if (kogel.x < -20 || kogel.x > B + 20 || kogel.y > H + 20) {
      kogel = null;
      if (schoten >= maxSchoten) return stop(false, "geen schoten meer");
    }
  }

  function teken() {
    ctx.fillStyle = "#bfe3ff"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#6fae54"; ctx.fillRect(0, H - 24, B, 24);
    ctx.fillStyle = "#9a9ea8";
    ctx.fillRect(kasteel.x - kasteel.b / 2, kasteel.y, kasteel.b, kasteel.h);
    ctx.fillStyle = "#7d818c";
    for (var t = 0; t < 3; t++) ctx.fillRect(kasteel.x - kasteel.b / 2 + t * 34, kasteel.y - 16, 22, 16);
    ctx.fillStyle = "#5b5f69";
    ctx.fillRect(kasteel.x - 14, kasteel.y + kasteel.h - 40, 28, 40);
    ctx.save(); ctx.translate(kanon.x, kanon.y);
    ctx.rotate(richtpunt ? Math.atan2(richtpunt.y - kanon.y, richtpunt.x - kanon.x) : -0.5);
    ctx.fillStyle = "#37414f"; ctx.fillRect(0, -10, 44, 20);
    ctx.restore();
    ctx.fillStyle = "#37414f";
    ctx.beginPath(); ctx.arc(kanon.x, kanon.y, 16, 0, Math.PI * 2); ctx.fill();
    if (kogel) { ctx.fillStyle = "#111"; ctx.beginPath(); ctx.arc(kogel.x, kogel.y, 7, 0, Math.PI * 2); ctx.fill(); }
    if (richtpunt && !kogel) {
      ctx.strokeStyle = "rgba(224,82,82,.7)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(richtpunt.x, richtpunt.y, 10, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.fillStyle = "#1b1f2a"; ctx.font = "700 20px system-ui"; ctx.textAlign = "center";
    ctx.fillText("schoten " + schoten + "/" + maxSchoten, B / 2, 34);
  }

  function stop(gewonnen, detail) {
    if (klaar) return; klaar = true;
    Speelhal.klaar({ score: raak * 100, tijdMs: Date.now() - beginTijd, zetten: schoten,
      gewonnen: gewonnen, detail: detail });
  }

  function start() {
    laatste = 0; var mijn = ++gen;
    requestAnimationFrame(function lus(nu) {
      if (mijn !== gen || klaar) return;
      if (!laatste) laatste = nu;
      var dt = Math.min(0.04, (nu - laatste) / 1000); laatste = nu;
      if (wacht > 0) { wacht -= dt; } else { stap(dt); }
      teken();
      requestAnimationFrame(lus);
    });
  }

  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); richten = true; richtpunt = punt(e); });
  doek.addEventListener("pointermove", function (e) { if (richten) richtpunt = punt(e); });
  doek.addEventListener("pointerup", function () { richten = false; schiet(); });
  document.addEventListener("keydown", function (e) { if (e.key === " ") schiet(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
