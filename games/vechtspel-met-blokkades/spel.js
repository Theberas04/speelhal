(function () {
  "use strict";
  // Vechtspel: sla toe met spatie, verdedig met omlaag. Krijg de vijand op nul.
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Spatie slaat toe, omlaag houdt je schild op.";
  vlak.appendChild(klad);

  var pHP, eHP, pCd, blok, eAanval, eCd, klaar, raf, tik, score;

  function nieuw() {
    pHP = 100; eHP = 100; pCd = 0; blok = false; eAanval = 0; eCd = 60; klaar = false; tik = 0; score = 0;
    Speelhal.bezig(0);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }
  var toetsen = {};
  document.addEventListener("keydown", function (e) { toetsen[e.key.toLowerCase()] = true; });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });
  function tikAanval() {
    if (klaar || pCd > 0) return;
    pCd = 18;
    if (eAanval > 0) { eHP -= 22; score += 30; }
    else { eHP -= 9; score += 10; }
    if (eHP < 0) eHP = 0;
    Speelhal.bezig(score);
  }
  c.addEventListener("click", tikAanval);
  c.addEventListener("touchstart", function (e) { tikAanval(); e.preventDefault(); }, { passive: false });

  function lus() {
    if (klaar) return;
    tik++;
    if (pCd > 0) pCd--;
    blok = !!(toetsen["arrowdown"] || toetsen["s"]);
    if (toetsen[" "]) tikAanval();

    // vijand kondigt aanval aan
    if (eCd > 0) eCd--;
    if (eCd === 0) eAanval = 30;
    if (eAanval > 0) {
      eAanval--;
      if (eAanval === 0) {
        pHP -= blok ? 5 : 16;
        eCd = 70 + Math.floor(Math.random() * 40);
        if (pHP <= 0) { pHP = 0; klaar = true; Speelhal.klaar({ score: score, zetten: tik, gewonnen: false, detail: "uitgeteld" }); return; }
      }
    }

    ctx.fillStyle = "#eaf4ff"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#cbd5e1"; ctx.fillRect(0, H - 40, B, 40);
    // vechter
    ctx.fillStyle = blok ? "#0f9d58" : "#2563eb";
    ctx.fillRect(160, H - 150, 40, 110);
    ctx.fillStyle = "#1e293b"; ctx.fillRect(160, H - 190, 40, 40);
    if (pCd > 12) { ctx.fillStyle = "#2563eb"; ctx.fillRect(200, H - 160, 46, 14); }
    // vijand
    ctx.fillStyle = eAanval > 0 ? "#b91c1c" : "#c0272d";
    ctx.fillRect(440, H - 150, 40, 110);
    ctx.fillStyle = "#1e293b"; ctx.fillRect(440, H - 190, 40, 40);
    if (eAanval > 0) { ctx.fillStyle = "#f6c453"; ctx.font = "bold 26px system-ui, sans-serif"; ctx.fillText("!", 456, H - 210); }
    // levensbalken
    ctx.fillStyle = "#334155"; ctx.fillRect(20, 24, 220, 18); ctx.fillRect(B - 240, 24, 220, 18);
    ctx.fillStyle = "#0f9d58"; ctx.fillRect(20, 24, 220 * pHP / 100, 18);
    ctx.fillStyle = "#ef4444"; ctx.fillRect(B - 240 + (220 - 220 * eHP / 100), 24, 220 * eHP / 100, 18);
    ctx.fillStyle = "#e2e8f0"; ctx.font = "14px system-ui, sans-serif";
    ctx.fillText("Jij " + pHP, 20, 60); ctx.fillText("Vijand " + eHP, B - 240, 60);
    if (eHP <= 0) { klaar = true; Speelhal.klaar({ score: score + 200, zetten: tik, gewonnen: true, detail: "vijand verslagen" }); return; }
    raf = requestAnimationFrame(lus);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();