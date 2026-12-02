// Balanstrap: houd de bal op de plank door de plank heen en weer te kantelen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 340, H = 300;
  var canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  canvas.style.touchAction = "none";
  var ctx = canvas.getContext("2d");
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  vlak.appendChild(canvas); vlak.appendChild(uitleg);

  var hoek, hoeksnelheid, bal, klaar, anim = null, begin, vorige, duur, storing;
  var links = false, rechts = false;

  function nieuw() {
    if (anim) cancelAnimationFrame(anim);
    hoek = 0; hoeksnelheid = 0; bal = 0; klaar = false; begin = Date.now(); vorige = 0; duur = 0; storing = 0;
    links = false; rechts = false;
    uitleg.textContent = "Kantel de plank met de pijltjes of door links/rechts op het scherm te tikken. Houd de bal erop.";
    Speelhal.bezig(0);
    anim = requestAnimationFrame(loop);
  }

  function loop(t) {
    if (klaar) return;
    if (!vorige) vorige = t;
    var dt = Math.min(2, (t - vorige) / 16); vorige = t;
    duur += dt / 60;
    if (links) hoeksnelheid -= 0.006 * dt;
    if (rechts) hoeksnelheid += 0.006 * dt;
    hoeksnelheid *= 0.98;
    hoek += hoeksnelheid * dt;
    hoek = Math.max(-0.6, Math.min(0.6, hoek));
    // de bal rolt de helling af
    bal += hoek * 0.06 * dt;
    // storingen
    storing += 0.01;
    bal += Math.sin(storing * 3) * 0.004 * dt;
    if (duur > 5) bal += (Math.random() - 0.5) * 0.02 * dt;
    Speelhal.bezig(Math.round(duur * 10));
    teken();
    if (Math.abs(bal) > 1.0 || Math.abs(hoek) > 0.58) return val();
    anim = requestAnimationFrame(loop);
  }

  function val() {
    klaar = true;
    var score = Math.round(duur * 100);
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: duur > 10, detail: "in balans gehouden: " + duur.toFixed(1) + " s" });
    uitleg.textContent = "De bal viel eraf na " + duur.toFixed(1) + " seconden. Score " + score + ".";
    teken();
  }

  function teken() {
    ctx.fillStyle = "#f7f8fc"; ctx.fillRect(0, 0, W, H);
    var midx = W / 2, midy = 200;
    var lengte = 200;
    var dx = Math.sin(hoek) * lengte / 2, dy = Math.cos(hoek) * lengte / 2;
    ctx.strokeStyle = "#1e40af"; ctx.lineWidth = 14; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(midx - dx, midy + dy);
    ctx.lineTo(midx + dx, midy - dy);
    ctx.stroke();
    // steunpunt
    ctx.fillStyle = "#4b5563";
    ctx.beginPath(); ctx.moveTo(midx - 16, midy + 6); ctx.lineTo(midx + 16, midy + 6); ctx.lineTo(midx, midy - 6); ctx.closePath(); ctx.fill();
    // bal
    var bx = midx + Math.sin(hoek) * lengte / 2 * bal;
    var by = midy - Math.cos(hoek) * lengte / 2 * bal;
    by = midy - Math.cos(hoek) * (lengte / 2) * bal - Math.sin(hoek) * 0;
    bx = midx + Math.sin(hoek) * (lengte / 2) * bal;
    by = midy - Math.cos(hoek) * (lengte / 2) * bal;
    ctx.fillStyle = "#c0272d";
    ctx.beginPath(); ctx.arc(bx, by - 12, 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#334155"; ctx.font = "14px sans-serif";
    ctx.fillText("tijd: " + duur.toFixed(1) + " s", 14, 26);
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") links = true;
    else if (e.key === "ArrowRight") rechts = true;
  });
  document.addEventListener("keyup", function (e) {
    if (e.key === "ArrowLeft") links = false;
    else if (e.key === "ArrowRight") rechts = false;
  });
  canvas.addEventListener("pointerdown", function (e) {
    var r = canvas.getBoundingClientRect();
    if (e.clientX - r.left < W / 2) links = true; else rechts = true;
  });
  canvas.addEventListener("pointerup", function () { links = false; rechts = false; });
  canvas.addEventListener("pointerleave", function () { links = false; rechts = false; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
