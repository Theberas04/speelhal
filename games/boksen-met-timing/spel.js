(function () {
  "use strict";
  // Boksen: ontwijk de stoot en sla terug op het juiste moment.
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Omlaag ontwijkt de stoot, spatie slaat terug in het groene venster.";
  vlak.appendChild(klad);

  var eHP, pHP, staat, timer, venster, raf, klaar, tik, score, blok;

  function nieuw() {
    eHP = 100; pHP = 100; staat = "wacht"; timer = 60; venster = 0; raf = 0; klaar = false; tik = 0; score = 0; blok = false;
    Speelhal.bezig(0);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }
  var toetsen = {};
  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    toetsen[k] = true;
    if (k === " ") {
      if (staat === "venster" && venster > 0) { eHP -= 20; score += 30; venster = 0; staat = "wacht"; timer = 60; }
      else { /* te vroeg: straf volgt bij de stoot */ }
    }
  });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });
  c.addEventListener("click", function () { if (staat === "venster" && venster > 0) { eHP -= 20; score += 30; venster = 0; staat = "wacht"; timer = 60; } });
  c.addEventListener("touchstart", function (e) { if (staat === "venster" && venster > 0) { eHP -= 20; score += 30; venster = 0; staat = "wacht"; timer = 60; } e.preventDefault(); }, { passive: false });

  function lus() {
    if (klaar) return;
    tik++;
    timer--;
    if (staat === "wacht" && timer <= 0) { staat = "telegraaf"; timer = 45; }
    else if (staat === "telegraaf" && timer <= 0) {
      blok = !!(toetsen["arrowdown"] || toetsen["s"]);
      if (blok) { staat = "venster"; venster = 26; }
      else { pHP -= 16; staat = "wacht"; timer = 70; }
    } else if (staat === "venster" && venster > 0) { venster--; if (venster <= 0) { staat = "wacht"; timer = 70; } }
    if (eHP < 0) eHP = 0; if (pHP < 0) pHP = 0;
    if (pHP <= 0) { klaar = true; Speelhal.klaar({ score: score, zetten: tik, gewonnen: false, detail: "uitgeteld" }); return; }
    if (eHP <= 0) { klaar = true; Speelhal.klaar({ score: score + 200, zetten: tik, gewonnen: true, detail: "de tegenstander uitgeteld" }); return; }

    ctx.fillStyle = "#fef3c7"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#dc2626"; ctx.fillRect(430, H / 2 - 60, 50, 120);
    ctx.fillStyle = "#1e293b"; ctx.beginPath(); ctx.arc(455, H / 2 - 80, 22, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = blok ? "#0f9d58" : "#2563eb"; ctx.fillRect(160, H / 2 - 60, 50, 120);
    ctx.fillStyle = "#1e293b"; ctx.beginPath(); ctx.arc(185, H / 2 - 80, 22, 0, Math.PI * 2); ctx.fill();
    if (staat === "telegraaf") { ctx.fillStyle = "#dc2626"; ctx.font = "bold 40px system-ui, sans-serif"; ctx.fillText("!", 470, H / 2 - 110); }
    if (staat === "venster") { ctx.fillStyle = "#0f9d58"; ctx.font = "bold 22px system-ui, sans-serif"; ctx.fillText("SLA NU!", 430, H / 2 - 110); }
    ctx.fillStyle = "#334155"; ctx.fillRect(20, 24, 240, 18); ctx.fillRect(B - 260, 24, 240, 18);
    ctx.fillStyle = "#0f9d58"; ctx.fillRect(20, 24, 240 * pHP / 100, 18);
    ctx.fillStyle = "#dc2626"; ctx.fillRect(B - 260 + (240 - 240 * eHP / 100), 24, 240 * eHP / 100, 18);
    ctx.fillStyle = "#1b1f2a"; ctx.font = "14px system-ui, sans-serif";
    ctx.fillText("Jij " + pHP, 20, 60); ctx.fillText("Tegenstander " + eHP, B - 260, 60);
    raf = requestAnimationFrame(lus);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();