// pong-twee-spelers: twee peddels, één balletje, tot vijf punten.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 560, H = 360;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var PH = 70, PW = 10, BAL = 8;
  var bal, pad1, pad2, punt1, punt2, raf, laatste, gedaan, toetsen = {};

  function nieuw() {
    pad1 = H / 2 - PH / 2; pad2 = H / 2 - PH / 2;
    punt1 = 0; punt2 = 0; gedaan = false;
    herstartBal(Math.random() < 0.5 ? 1 : -1);
    Speelhal.bezig(0);
    laatste = 0;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(loop);
  }

  function herstartBal(richting) {
    bal = { x: B / 2, y: H / 2, dx: richting * 4, dy: (Math.random() * 2 - 1) * 3 };
  }

  function loop(ts) {
    if (!laatste) laatste = ts;
    var dt = Math.min(40, ts - laatste) / 16.67;
    laatste = ts;
    stap(dt);
    teken();
    if (!gedaan) raf = requestAnimationFrame(loop);
  }

  function stap(dt) {
    var s = 6 * dt;
    if (toetsen["w"]) pad1 -= s;
    if (toetsen["s"]) pad1 += s;
    if (toetsen["arrowup"]) pad2 -= s;
    if (toetsen["arrowdown"]) pad2 += s;
    pad1 = Math.max(0, Math.min(H - PH, pad1));
    pad2 = Math.max(0, Math.min(H - PH, pad2));
    bal.x += bal.dx * dt; bal.y += bal.dy * dt;
    if (bal.y < BAL || bal.y > H - BAL) bal.dy *= -1;
    if (bal.x < PW + BAL && bal.y > pad1 && bal.y < pad1 + PH && bal.dx < 0) {
      bal.dx *= -1.05; bal.x = PW + BAL;
      bal.dy += ((bal.y - (pad1 + PH / 2)) / (PH / 2)) * 3;
    }
    if (bal.x > B - PW - BAL && bal.y > pad2 && bal.y < pad2 + PH && bal.dx > 0) {
      bal.dx *= -1.05; bal.x = B - PW - BAL;
      bal.dy += ((bal.y - (pad2 + PH / 2)) / (PH / 2)) * 3;
    }
    if (bal.x < -20) { punt2++; herstartBal(1); Speelhal.bezig(punt1 * 10 + punt2); }
    if (bal.x > B + 20) { punt1++; herstartBal(-1); Speelhal.bezig(punt1 * 10 + punt2); }
    if (punt1 >= 5 || punt2 >= 5) einde();
  }

  function einde() {
    gedaan = true;
    var winnaar = punt1 >= 5 ? "groen" : "blauw";
    Speelhal.klaar({ score: punt1 * 10 + punt2, gewonnen: true, detail: winnaar + " wint " + punt1 + "-" + punt2 });
  }

  function teken() {
    stift.fillStyle = "#0e1117"; stift.fillRect(0, 0, B, H);
    stift.strokeStyle = "#2b3245"; stift.lineWidth = 2;
    for (var y = 8; y < H; y += 24) { stift.beginPath(); stift.moveTo(B / 2, y); stift.lineTo(B / 2, y + 12); stift.stroke(); }
    stift.fillStyle = "#34c37a"; stift.fillRect(0, pad1, PW, PH);
    stift.fillStyle = "#6f9bff"; stift.fillRect(B - PW, pad2, PW, PH);
    stift.fillStyle = "#fff";
    stift.beginPath(); stift.arc(bal.x, bal.y, BAL, 0, Math.PI * 2); stift.fill();
    stift.font = "bold 28px system-ui, sans-serif";
    stift.fillText(punt1, B / 2 - 40, 40);
    stift.fillText(punt2, B / 2 + 24, 40);
  }

  document.addEventListener("keydown", function (e) { toetsen[e.key.toLowerCase()] = true; });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
