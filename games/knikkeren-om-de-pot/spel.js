// Knikkeren om de pot: mik je knikkers zo dicht mogelijk bij de pot.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 540;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var potY = H - 90, pot, knikker, schoten, raak, klaar, beginTijd, maxSchoten = 6, gen = 0, laatste = 0;
  var richten = false, begin, richtpunt, beste;

  function nieuw() {
    pot = { x: 90 + Math.random() * (B - 180), r: 26 };
    knikker = null; schoten = 0; raak = 0; klaar = false; beginTijd = Date.now();
    richten = false; begin = null; richtpunt = null; beste = 9999;
    Speelhal.bezig(0); start();
  }

  function punt(e) {
    var r = doek.getBoundingClientRect();
    return { x: (e.clientX - r.left) * B / r.width, y: (e.clientY - r.top) * H / r.height };
  }

  function schiet() {
    if (klaar || knikker || schoten >= maxSchoten || !richtpunt || !begin) return;
    var dx = richtpunt.x - begin.x, dy = richtpunt.y - begin.y;
    var kracht = 2.4;
    knikker = { x: begin.x, y: begin.y, vx: dx * kracht, vy: dy * kracht, levend: true };
    schoten++;
  }

  function stap(dt) {
    if (!knikker) return;
    knikker.vy += 260 * dt;
    knikker.x += knikker.vx * dt; knikker.y += knikker.vy * dt;
    if (knikker.y >= potY) {
      var afstand = Math.abs(knikker.x - pot.x);
      beste = Math.min(beste, afstand);
      knikker = null;
      if (afstand < pot.r) {
        raak++; Speelhal.bezig(1000);
        return stop(true, "de knikker in de pot na " + schoten + " worpen");
      }
      Speelhal.bezig(Math.max(0, 500 - Math.round(beste)));
      if (schoten >= maxSchoten) return stop(false, "geen worpen meer, dichtstbij op " + Math.round(beste) + " px");
    }
    if (knikker && (knikker.x < -20 || knikker.x > B + 20 || knikker.y > H + 20)) {
      knikker = null;
      if (schoten >= maxSchoten) return stop(false, "geen worpen meer");
    }
  }

  function teken() {
    ctx.fillStyle = "#7c9a4f"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#5f7a3a"; ctx.fillRect(0, potY + 10, B, H - potY);
    ctx.fillStyle = "#8a5a2a";
    ctx.beginPath(); ctx.ellipse(pot.x, potY, pot.r, pot.r * 0.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#4a2f16";
    ctx.beginPath(); ctx.ellipse(pot.x, potY, pot.r * 0.75, pot.r * 0.38, 0, 0, Math.PI * 2); ctx.fill();
    if (knikker) { ctx.fillStyle = "#2f6fd0"; ctx.beginPath(); ctx.arc(knikker.x, knikker.y, 8, 0, Math.PI * 2); ctx.fill(); }
    if (richten && begin && richtpunt) {
      ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(begin.x, begin.y); ctx.lineTo(richtpunt.x, richtpunt.y); ctx.stroke();
    }
    ctx.fillStyle = "#fff"; ctx.font = "700 20px system-ui"; ctx.textAlign = "center";
    ctx.fillText("worpen " + schoten + "/" + maxSchoten, B / 2, 32);
    ctx.font = "600 14px system-ui";
    ctx.fillText("sleep vanaf je knikker om te mikken", B / 2, 54);
  }

  function stop(gewonnen, detail) {
    if (klaar) return; klaar = true;
    Speelhal.klaar({ score: gewonnen ? Math.max(0, 1000 - schoten * 100) : Math.max(0, 500 - beste),
      tijdMs: Date.now() - beginTijd, zetten: schoten, gewonnen: gewonnen, detail: detail });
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

  doek.addEventListener("pointerdown", function (e) {
    e.preventDefault();
    if (knikker || klaar) return;
    begin = { x: B / 2, y: H - 30 }; richtpunt = punt(e); richten = true;
  });
  doek.addEventListener("pointermove", function (e) { if (richten) richtpunt = punt(e); });
  doek.addEventListener("pointerup", function () { if (richten) { schiet(); richten = false; } });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
