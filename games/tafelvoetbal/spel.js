// Tafelvoetbal: beweeg je stang en schiet de bal in het doel van de computer.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 520, H = 380;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  doek.style.touchAction = "none";
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var PW = 92, PH = 14, BAL = 9, DOEL = 130;
  var bal, ik, tegen, puntIk, puntTegen, raf, laatste, levend, toetsen = {};

  function nieuw() {
    ik = B / 2; tegen = B / 2; puntIk = 0; puntTegen = 0; levend = true; laatste = 0;
    herstart(Math.random() < 0.5 ? 1 : -1);
    klad.textContent = "Beweeg met muis of pijltjes. Wie het eerst vijf doelpunten maakt wint.";
    Speelhal.bezig(0);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }
  function herstart(richting) {
    bal = { x: B / 2, y: H / 2, vx: (Math.random() * 2 - 1) * 2.4, vy: richting * 3.6 };
  }
  function punt(e) { var r = doek.getBoundingClientRect(); return (e.clientX - r.left) * B / r.width; }
  doek.addEventListener("pointermove", function (e) { if (levend) ik = Math.max(PW / 2, Math.min(B - PW / 2, punt(e))); });
  doek.addEventListener("pointerdown", function (e) { if (levend) ik = Math.max(PW / 2, Math.min(B - PW / 2, punt(e))); });

  function lus(ts) {
    if (!levend) return;
    if (!laatste) laatste = ts;
    var dt = Math.min(40, ts - laatste) / 16.67; laatste = ts;
    stap(dt); teken();
    raf = requestAnimationFrame(lus);
  }
  function stap(dt) {
    var s = 5 * dt;
    if (toetsen["arrowleft"] || toetsen["a"]) ik -= s;
    if (toetsen["arrowright"] || toetsen["d"]) ik += s;
    ik = Math.max(PW / 2, Math.min(B - PW / 2, ik));
    var doelX = bal.x + bal.vx * 6;
    tegen += Math.max(-4 * dt, Math.min(4 * dt, doelX - tegen));
    tegen = Math.max(PW / 2, Math.min(B - PW / 2, tegen));
    bal.x += bal.vx * dt; bal.y += bal.vy * dt;
    if (bal.x < BAL) { bal.x = BAL; bal.vx *= -1; }
    if (bal.x > B - BAL) { bal.x = B - BAL; bal.vx *= -1; }
    if (bal.vy < 0 && bal.y < 40 && bal.y > 26 && Math.abs(bal.x - tegen) < PW / 2 && bal.x > (B - DOEL) / 2 && bal.x < (B + DOEL) / 2) {
      bal.vy = Math.abs(bal.vy); bal.y = 40; bal.vx += (bal.x - tegen) / 20;
    }
    if (bal.vy > 0 && bal.y > H - 40 && bal.y < H - 26 && Math.abs(bal.x - ik) < PW / 2 && bal.x > (B - DOEL) / 2 && bal.x < (B + DOEL) / 2) {
      bal.vy = -Math.abs(bal.vy); bal.y = H - 40; bal.vx += (bal.x - ik) / 20;
    }
    if (bal.y < 6) { if (bal.x > (B - DOEL) / 2 && bal.x < (B + DOEL) / 2) { puntIk++; Speelhal.bezig(puntIk * 10 + puntTegen); herstart(-1); } else { bal.y = 6; bal.vy = Math.abs(bal.vy); } }
    if (bal.y > H - 6) { if (bal.x > (B - DOEL) / 2 && bal.x < (B + DOEL) / 2) { puntTegen++; Speelhal.bezig(puntIk * 10 + puntTegen); herstart(1); } else { bal.y = H - 6; bal.vy = -Math.abs(bal.vy); } }
    if (puntIk >= 5 || puntTegen >= 5) einde();
  }
  function einde() {
    levend = false; var win = puntIk >= 5;
    klad.textContent = win ? "Gewonnen! " + puntIk + "-" + puntTegen : "Verloren. " + puntIk + "-" + puntTegen;
    Speelhal.klaar({ score: puntIk * 10 + puntTegen, gewonnen: win, detail: puntIk + "-" + puntTegen });
  }
  function teken() {
    stift.fillStyle = "#1a6b32"; stift.fillRect(0, 0, B, H);
    stift.strokeStyle = "#cfe8d4"; stift.lineWidth = 3;
    stift.beginPath(); stift.moveTo(10, H / 2); stift.lineTo(B - 10, H / 2); stift.stroke();
    stift.strokeRect((B - DOEL) / 2, 0, DOEL, 8); stift.strokeRect((B - DOEL) / 2, H - 8, DOEL, 8);
    stift.fillStyle = "#f4f4f4"; stift.fillRect(tegen - PW / 2, 40, PW, PH);
    stift.fillStyle = "#2563eb"; stift.fillRect(ik - PW / 2, H - 40 - PH, PW, PH);
    stift.fillStyle = "#fff"; stift.beginPath(); stift.arc(bal.x, bal.y, BAL, 0, Math.PI * 2); stift.fill();
    stift.font = "700 20px system-ui"; stift.fillStyle = "#fff";
    stift.fillText("Jij " + puntIk + " - " + puntTegen + " Computer", 14, H / 2 - 10);
  }
  document.addEventListener("keydown", function (e) { toetsen[e.key.toLowerCase()] = true; });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });
  window.spelOpnieuw = nieuw; nieuw();
})();