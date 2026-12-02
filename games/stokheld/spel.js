// Stokheld: laat de held met een stok over de gaten stappen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 480, H = 420, GROND = H - 60;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Houd ingedrukt om de stok te laten groeien, laat los om te leunen en over te steken.";
  vlak.appendChild(klad);

  var platformen, held, stok, groeit, valt, score, klaar, raf = 0, laatste = 0, staat;

  function nieuw() {
    platformen = [{ x: 40, w: 70 }, { x: 200, w: 70 }, { x: 330, w: 60 }];
    held = 0; stok = 0; groeit = false; valt = false; score = 0; klaar = false; laatste = 0; staat = 0;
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
    if (groeit) stok = Math.min(240, stok + 2.2 * dt);
    if (staat === 1) { staat = 0; groeit = true; stok = 0; return; }
    if (valt) {
      staat += 3 * dt;
      var hpaal = platformen[held];
      var top = hpaal.x + hpaal.w + stok;
      var volgende = platformen[held + 1];
      if (staat >= 6) {
        if (volgende && top > volgende.x && top < volgende.x + volgende.w) {
          held++; score++; Speelhal.bezig(score); stok = 0; valt = false; staat = 0;
          platformen.push({ x: platformen[platformen.length - 1].x + 110 + Math.random() * 40, w: 50 + Math.random() * 40 });
          if (held >= platformen.length - 2) platformen.push({ x: platformen[platformen.length - 1].x + 100 + Math.random() * 60, w: 45 + Math.random() * 40 });
        } else { klaar = true; cancelAnimationFrame(raf); return Speelhal.klaar({ score: score, gewonnen: false, detail: "misgestapt" }); }
      }
    }
  }

  function teken() {
    stift.fillStyle = "#dff0ff"; stift.fillRect(0, 0, B, H);
    var verschuif = Math.max(0, platformen[held].x - 60);
    platformen.forEach(function (p) {
      stift.fillStyle = "#5a4632"; stift.fillRect(p.x - verschuif, GROND, p.w, 20);
    });
    var h = platformen[held];
    var hx = h.x + h.w - verschuif;
    stift.strokeStyle = "#c0392b"; stift.lineWidth = 5;
    stift.beginPath(); stift.moveTo(hx, GROND); 
    if (groeit) stift.lineTo(hx, GROND - stok);
    else if (valt) stift.lineTo(hx + stok, GROND);
    stift.stroke();
    var lx = held === 0 ? hx : hx;
    stift.fillStyle = "#1b1f2a";
    stift.fillRect(lx - 10, GROND - 34, 12, 20);
    stift.beginPath(); stift.arc(lx - 4, GROND - 40, 8, 0, Math.PI * 2); stift.fill();
    stift.fillText("Overgestoken " + score, 14, 30);
  }

  function begin() { if (!klaar && !valt) { staat = 1; } }
  function los() { if (!klaar && !valt) { groeit = false; valt = true; if (stok < 10) stok = 10; } }
  document.addEventListener("keydown", function (e) { if (e.key === " ") begin(); });
  document.addEventListener("keyup", function (e) { if (e.key === " ") los(); });
  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); begin(); });
  doek.addEventListener("pointerup", function (e) { e.preventDefault(); los(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
