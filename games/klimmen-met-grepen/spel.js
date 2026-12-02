(function () {
  "use strict";
  // Klimmen met grepen: klim omhoog langs de beste route.
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Pijltjes of WASD bewegen naar een greep. Bereik de top.";
  vlak.appendChild(klad);

  var grepen, kol, rij, score, klaar, raf, tik, hoogte;

  function nieuw() {
    kol = 2; rij = 9; score = 0; klaar = false; tik = 0; hoogte = 9;
    grepen = [];
    for (var r = 0; r < 10; r++) { var g = []; for (var k = 0; k < 5; k++) g.push(Math.random() < 0.7 || (r === 9 && k === 2)); grepen.push(g); }
    grepen[9][2] = true; grepen[0][2] = true;
    Speelhal.bezig(0);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }
  var toetsen = {};
  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    toetsen[k] = true;
    if (k === "arrowleft" || k === "a") probeer(kol - 1, rij);
    else if (k === "arrowright" || k === "d") probeer(kol + 1, rij);
    else if (k === "arrowup" || k === "w") probeer(kol, rij - 1);
    else if (k === "arrowdown" || k === "s") probeer(kol, rij + 1);
  });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });
  function probeer(nk, nr) {
    if (klaar) return;
    if (nk < 0 || nk > 4 || nr < 0 || nr > 9) return;
    if (!grepen[nr][nk]) return;
    if (Math.abs(nk - kol) + Math.abs(nr - rij) !== 1) return;
    var vooruitgang = rij - nr;
    kol = nk; rij = nr;
    if (vooruitgang > 0) { score += vooruitgang * 20; Speelhal.bezig(score); }
    tik++;
    if (score > (hoogte - rij) * 20) hoogte = rij;
    if (rij === 0) { klaar = true; Speelhal.klaar({ score: score + 200, zetten: tik, gewonnen: true, detail: "de top bereikt" }); }
  }

  function lus() {
    if (klaar) return;
    tik++;
    var VAKX = B / 5, VAKY = H / 10;
    ctx.fillStyle = "#1e293b"; ctx.fillRect(0, 0, B, H);
    for (var r = 0; r < 10; r++) for (var k = 0; k < 5; k++) {
      if (grepen[r][k]) {
        ctx.fillStyle = "#f97316";
        ctx.beginPath(); ctx.arc(k * VAKX + VAKX / 2, r * VAKY + VAKY / 2, 12, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#7c2d12"; ctx.beginPath(); ctx.arc(k * VAKX + VAKX / 2, r * VAKY + VAKY / 2, 5, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.fillStyle = "#22c55e"; ctx.beginPath(); ctx.arc(kol * VAKX + VAKX / 2, rij * VAKY + VAKY / 2, 14, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#e2e8f0"; ctx.font = "bold 18px system-ui, sans-serif";
    ctx.fillText("Score " + score + "   Hoogte " + (9 - rij) + " / 9", 16, 28);
    raf = requestAnimationFrame(lus);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();