// Strafschoppen: schiet de penalty's langs de keeper.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 480, H = 340, DOELX = 130, DOELW = 220, DOELY = 60, DOELH = 130;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Klik of tik in het doel om te schieten. De keeper duikt naar een kant.";
  vlak.appendChild(klad);

  var bal, keeper, doelpunten, beurten, klaar, raf = 0, laatste = 0, schot, wacht, melding;

  function nieuw() {
    bal = { x: B / 2, y: H - 40 };
    keeper = { x: B / 2, duik: 0 };
    doelpunten = 0; beurten = 5; klaar = false; laatste = 0; schot = null; wacht = 0; melding = "Klik in het doel!";
    Speelhal.bezig(0); teken();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }

  function loop(ts) {
    if (klaar) return;
    if (!laatste) laatste = ts;
    var dt = Math.min(40, ts - laatste) / 16.67; laatste = ts;
    stap(dt);
    if (klaar) return;
    teken();
    raf = requestAnimationFrame(loop);
  }

  function stap(dt) {
    if (schot) {
      schot.t += 0.05 * dt;
      bal.x = bal.x + (schot.tx - bal.x) * 0.15 * dt;
      bal.y = bal.y + (schot.ty - bal.y) * 0.15 * dt;
      keeper.x += keeper.duik * 6 * dt;
      if (schot.t > 1) {
        var geraakt = Math.abs(keeper.x - bal.x) < 34;
        if (!geraakt) { doelpunten++; Speelhal.bezig(doelpunten * 20); melding = "Doelpunt!"; }
        else melding = "Gered door de keeper!";
        schot = null; beurten--;
        if (beurten <= 0) { klaar = true; cancelAnimationFrame(raf); return Speelhal.klaar({ score: doelpunten * 20, gewonnen: doelpunten >= 3, detail: doelpunten + " van 5 benut" }); }
        bal.x = B / 2; bal.y = H - 40; keeper.x = B / 2;
      }
    }
  }

  function schiet(px, py) {
    if (klaar || schot) return;
    schot = { tx: px, ty: py, t: 0 };
    keeper.duik = Math.random() < 0.5 ? -1 : 1;
    melding = "Schot onderweg...";
  }

  function teken() {
    stift.fillStyle = "#3fae4b"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#e9f7e6"; stift.fillRect(0, DOELY + DOELH, B, 6);
    stift.strokeStyle = "#fff"; stift.lineWidth = 6; stift.strokeRect(DOELX, DOELY, DOELW, DOELH);
    stift.strokeStyle = "rgba(255,255,255,0.5)"; stift.lineWidth = 2;
    for (var i = 1; i < 6; i++) { stift.beginPath(); stift.moveTo(DOELX + i * DOELW / 6, DOELY); stift.lineTo(DOELX + i * DOELW / 6, DOELY + DOELH); stift.stroke(); }
    stift.fillStyle = "#f4a51c"; stift.beginPath(); stift.arc(keeper.x, DOELY + 70, 22, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#f4a51c"; stift.fillRect(keeper.x - 16, DOELY + 90, 32, 30);
    stift.fillStyle = "#fff"; stift.beginPath(); stift.arc(bal.x, bal.y, 12, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#1b1f2a"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Doelpunten " + doelpunten + "/5", 14, 30);
    stift.fillStyle = "#111"; stift.font = "15px system-ui, sans-serif";
    stift.fillText(melding, 14, H - 14);
  }

  doek.addEventListener("pointerdown", function (e) {
    var r = doek.getBoundingClientRect();
    var x = (e.clientX - r.left) * B / r.width, y = (e.clientY - r.top) * H / r.height;
    if (y < DOELY + DOELH + 20) schiet(Math.max(DOELX + 10, Math.min(DOELX + DOELW - 10, x)), Math.max(DOELY + 10, Math.min(DOELY + DOELH - 10, y)));
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
