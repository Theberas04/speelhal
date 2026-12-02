// Tekenbord: teken met twee knoppen en gum het bord leeg.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var G = 22, T = 18, B = G * T, KNOBH = 90;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = B + KNOBH;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Draai aan de twee knoppen om te tekenen. Het bord vol is gewonnen.";
  vlak.appendChild(klad);

  var pen, vakjes, gevuld, klaar, raf = 0, laatste = 0, sleepKnop;

  function nieuw() {
    pen = { c: Math.floor(G / 2), r: Math.floor(G / 2) };
    vakjes = {};
    gevuld = 0; klaar = false; laatste = 0; sleepKnop = null;
    knopX = 30; knopY = 0;
    Speelhal.bezig(0); teken();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }
  var knopX = 30, knopY = 0;

  function loop(ts) {
    if (klaar) return;
    if (!laatste) laatste = ts;
    laatste = ts;
    teken();
    raf = requestAnimationFrame(loop);
  }

  function markeer() {
    var k = pen.c + "," + pen.r;
    if (!vakjes[k]) { vakjes[k] = true; gevuld++; Speelhal.bezig(Math.floor(gevuld / (G * G) * 100)); if (gevuld >= G * G * 0.7) { klaar = true; cancelAnimationFrame(raf); Speelhal.klaar({ score: Math.floor(gevuld / (G * G) * 100), gewonnen: true, detail: "bord voor " + Math.floor(gevuld / (G * G) * 100) + " procent vol" }); } }
  }
  function gum() { vakjes = {}; gevuld = 0; Speelhal.bezig(0); }

  function teken() {
    stift.fillStyle = "#f4f6fb"; stift.fillRect(0, 0, B, B + KNOBH);
    stift.fillStyle = "#dfe4ee";
    for (var c = 0; c < G; c++) for (var r = 0; r < G; r++) { if (!vakjes[c + "," + r]) { stift.fillRect(c * T + 1, r * T + 1, T - 2, T - 2); } }
    stift.fillStyle = "#2f6ed4";
    for (var k in vakjes) { var p = k.split(","); stift.fillRect(Number(p[0]) * T + 1, Number(p[1]) * T + 1, T - 2, T - 2); }
    stift.fillStyle = "#e23b3b"; stift.beginPath(); stift.arc(pen.c * T + T / 2, pen.r * T + T / 2, T * 0.35, 0, Math.PI * 2); stift.fill();
    // knoppen
    stift.fillStyle = "#c9cdd6"; stift.beginPath(); stift.arc(knopX, B + KNOBH / 2, 26, 0, Math.PI * 2); stift.fill();
    stift.beginPath(); stift.arc(B - 60, B + KNOBH / 2, 26, 0, Math.PI * 2); stift.fill();
    stift.strokeStyle = "#5a6070"; stift.lineWidth = 3;
    stift.beginPath(); stift.moveTo(knopX, B + KNOBH / 2); stift.lineTo(knopX + Math.cos(knopY) * 20, B + KNOBH / 2 + Math.sin(knopY) * 20); stift.stroke();
    stift.beginPath(); stift.moveTo(B - 60, B + KNOBH / 2); stift.lineTo(B - 60 + Math.sin(knopX / 60) * 20, B + KNOBH / 2 - Math.cos(knopY) * 0); stift.stroke();
    stift.fillStyle = "#5a6070"; stift.font = "12px system-ui, sans-serif";
    stift.fillText("links-rechts", knopX - 32, B + KNOBH - 6);
    stift.fillText("op-neer", B - 88, B + KNOBH - 6);
    stift.fillStyle = "#1b1f2a"; stift.font = "bold 14px system-ui, sans-serif";
    stift.fillText("Gevuld " + Math.floor(gevuld / (G * G) * 100) + "%", 8, B + 18);
  }

  function punt(e) { var r = doek.getBoundingClientRect(); var p = e.touches ? e.touches[0] : e; return { x: (p.clientX - r.left) * B / r.width, y: (p.clientY - r.top) * (B + KNOBH) / r.height }; }
  doek.addEventListener("pointerdown", function (e) {
    var q = punt(e);
    if (q.y > B) {
      if (Math.abs(q.x - knopX) < 34) sleepKnop = "h";
      else if (Math.abs(q.x - (B - 60)) < 34) sleepKnop = "v";
      else { gum(); }
    }
  });
  doek.addEventListener("pointermove", function (e) {
    if (!sleepKnop) return;
    var q = punt(e);
    if (sleepKnop === "h") { var nc = Math.max(0, Math.min(G - 1, Math.round(q.x / T))); while (pen.c < nc) { pen.c++; markeer(); } while (pen.c > nc) { pen.c--; markeer(); } }
    else { var nr = Math.max(0, Math.min(G - 1, Math.round(q.y / T))); while (pen.r < nr) { pen.r++; markeer(); } while (pen.r > nr) { pen.r--; markeer(); } }
  });
  doek.addEventListener("pointerup", function () { sleepKnop = null; });
  doek.addEventListener("pointercancel", function () { sleepKnop = null; });
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") { pen.c = Math.max(0, pen.c - 1); markeer(); }
    if (e.key === "ArrowRight") { pen.c = Math.min(G - 1, pen.c + 1); markeer(); }
    if (e.key === "ArrowUp") { pen.r = Math.max(0, pen.r - 1); markeer(); }
    if (e.key === "ArrowDown") { pen.r = Math.min(G - 1, pen.r + 1); markeer(); }
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
