// Ballen sorteren: sorteer de gekleurde ballen in de juiste buizen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var vlakEl = document.createElement("canvas");
  var B = 420, H = 300;
  vlakEl.width = B; vlakEl.height = H;
  vlak.appendChild(vlakEl);
  var stift = vlakEl.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik een bal aan en daarna de buis met dezelfde kleur. Sorteer alles.";
  vlak.appendChild(klad);

  var KLEUREN = ["#e23b3b", "#2f6ed4", "#4caf50"];
  var NAMEN = ["rood", "blauw", "groen"];
  var ballen, buizen, gekozen, zetten, klaar, raf = 0, laatste = 0;

  function nieuw() {
    ballen = [];
    for (var i = 0; i < 9; i++) ballen.push({ kleur: i % 3, x: 60 + i * 38, y: 150, klaar: false });
    buizen = [];
    for (var j = 0; j < 3; j++) buizen.push({ kleur: j, x: 70 + j * 120, inhoud: [] });
    gekozen = -1; zetten = 0; klaar = false; laatste = 0;
    Speelhal.bezig(0); teken();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }
  function loop(ts) { if (klaar) return; laatste = ts; teken(); raf = requestAnimationFrame(loop); }

  function teken() {
    stift.fillStyle = "#f4f6fb"; stift.fillRect(0, 0, B, H);
    ballen.forEach(function (b, i) {
      stift.globalAlpha = b.klaar ? 0.25 : 1;
      stift.fillStyle = KLEUREN[b.kleur];
      stift.beginPath(); stift.arc(b.x, b.y, 16, 0, Math.PI * 2); stift.fill();
      stift.globalAlpha = 1;
      if (i === gekozen) { stift.strokeStyle = "#111"; stift.lineWidth = 3; stift.beginPath(); stift.arc(b.x, b.y, 20, 0, Math.PI * 2); stift.stroke(); }
    });
    buizen.forEach(function (buis) {
      stift.strokeStyle = KLEUREN[buis.kleur]; stift.lineWidth = 5; stift.strokeRect(buis.x, 200, 80, 70);
      stift.fillStyle = "#1b1f2a"; stift.font = "13px system-ui, sans-serif";
      stift.fillText(NAMEN[buis.kleur], buis.x + 20, 290);
      for (var s = 0; s < buis.inhoud.length; s++) { stift.fillStyle = KLEUREN[buis.kleur]; stift.beginPath(); stift.arc(buis.x + 16 + s * 24, 235, 10, 0, Math.PI * 2); stift.fill(); }
    });
    stift.fillStyle = "#1b1f2a"; stift.font = "bold 16px system-ui, sans-serif";
    stift.fillText("Zetten " + zetten, 14, 30);
  }

  vlakEl.addEventListener("pointerdown", function (e) {
    if (klaar) return;
    var r = vlakEl.getBoundingClientRect();
    var x = (e.clientX - r.left) * B / r.width, y = (e.clientY - r.top) * H / r.height;
    if (y < 200) {
      for (var i = 0; i < ballen.length; i++) if (!ballen[i].klaar && Math.hypot(ballen[i].x - x, ballen[i].y - y) < 20) { gekozen = i; teken(); return; }
    } else {
      for (var j = 0; j < buizen.length; j++) if (x > buizen[j].x && x < buizen[j].x + 80) {
        if (gekozen >= 0 && ballen[gekozen].kleur === buizen[j].kleur) { buizen[j].inhoud.push(ballen[gekozen].kleur); ballen[gekozen].klaar = true; zetten++; Speelhal.bezig(Math.max(0, 300 - zetten * 5)); gekozen = -1; if (ballen.every(function (b) { return b.klaar; })) { klaar = true; cancelAnimationFrame(raf); Speelhal.klaar({ score: Math.max(0, 300 - zetten * 5), zetten: zetten, gewonnen: true, detail: "gesorteerd in " + zetten + " zetten" }); } }
        else { gekozen = -1; }
        teken(); return;
      }
    }
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
