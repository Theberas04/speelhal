// Kleurenrad: het rad draait; stop het precies op de gevraagde kleur.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 300, H = 300, R = 120;
  var canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  canvas.style.touchAction = "none";
  var ctx = canvas.getContext("2d");
  var kleurvak = document.createElement("div");
  kleurvak.style.cssText = "font-size:1.1rem;font-weight:700;margin:.4rem 0;";
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  vlak.appendChild(canvas); vlak.appendChild(kleurvak); vlak.appendChild(uitleg);

  var KLEUREN = ["#c0272d", "#0f9d58", "#2563eb", "#f59e0b", "#7c3aed", "#0e7490"];
  var NAMEN = { "#c0272d": "rood", "#0f9d58": "groen", "#2563eb": "blauw", "#f59e0b": "oranje", "#7c3aed": "paars", "#0e7490": "turkoois" };
  var hoek, snelheid, doel, score, klaar, anim = null, begin, vorige, gestopt;

  function nieuw() {
    if (anim) cancelAnimationFrame(anim);
    hoek = 0; snelheid = 3 + Math.random() * 2; doel = KLEUREN[Math.floor(Math.random() * KLEUREN.length)];
    score = 0; klaar = false; gestopt = false; begin = Date.now(); vorige = 0;
    kleurvak.textContent = "Stop op: " + NAMEN[doel];
    uitleg.textContent = "Druk op de spatie of tik op het rad om te stoppen.";
    Speelhal.bezig(0);
    anim = requestAnimationFrame(loop);
  }

  function loop(t) {
    if (klaar) return;
    if (!vorige) vorige = t;
    var dt = Math.min(2, (t - vorige) / 16); vorige = t;
    if (!gestopt) hoek += snelheid * dt * 0.02;
    teken();
    anim = requestAnimationFrame(loop);
  }

  function stop() {
    if (klaar || gestopt) return;
    gestopt = true;
    var segment = Math.PI * 2 / KLEUREN.length;
    var norm = ((-hoek % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    var idx = Math.floor(norm / segment) % KLEUREN.length;
    var gestopt_op = KLEUREN[idx];
    var goed = gestopt_op === doel;
    if (goed) score += 100;
    kleurvak.textContent = goed ? "Goed! Op " + NAMEN[gestopt_op] + "." : "Mis, het was " + NAMEN[gestopt_op] + ".";
    Speelhal.bezig(score);
    var keer = 0;
    var tik = setInterval(function () {
      keer++;
      hoek += 0.05;
      teken();
      if (keer >= 30) {
        clearInterval(tik);
        eindRonde();
      }
    }, 16);
  }

  var ronde = 0;
  function eindRonde() {
    ronde++;
    if (ronde >= 5) return einde();
    snelheid = 3 + Math.random() * 3 + ronde;
    doel = KLEUREN[Math.floor(Math.random() * KLEUREN.length)];
    gestopt = false;
    kleurvak.textContent = "Stop op: " + NAMEN[doel];
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: score >= 300, detail: score / 100 + " van 5 goed" });
    kleurvak.textContent = "Klaar! Score " + score;
  }

  function teken() {
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    ctx.translate(W / 2, H / 2);
    var segment = Math.PI * 2 / KLEUREN.length;
    KLEUREN.forEach(function (k, i) {
      ctx.fillStyle = k;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, R, i * segment + hoek, (i + 1) * segment + hoek);
      ctx.closePath(); ctx.fill();
    });
    ctx.restore();
    // pijl bovenaan
    ctx.fillStyle = "#1b1f2a";
    ctx.beginPath(); ctx.moveTo(W / 2 - 12, 18); ctx.lineTo(W / 2 + 12, 18); ctx.lineTo(W / 2, 46); ctx.closePath(); ctx.fill();
  }

  document.addEventListener("keydown", function (e) { if (e.key === " ") stop(); });
  canvas.addEventListener("pointerdown", stop);

  window.spelOpnieuw = nieuw;
  nieuw();
})();
