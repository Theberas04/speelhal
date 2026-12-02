(function () {
  "use strict";
  // Roeiwedstrijd: houd het ritme vast en roei naar de eindstreep.
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Spatie of klik op het ritme om te roeien.";
  vlak.appendChild(klad);

  var maat, richting, afstand, L = 100, raf, klaar, tik, slagen, laatste;

  function nieuw() {
    maat = 0; richting = 1; afstand = 0; raf = 0; klaar = false; tik = 0; slagen = 0; laatste = 0;
    Speelhal.bezig(0);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }
  function slag() {
    if (klaar) return;
    tik++;
    if (maat > 0.35 && maat < 0.65) { afstand += 2.2; slagen++; Speelhal.bezig(Math.round(afstand)); }
    else if (maat > 0.82 || maat < 0.18) { afstand += 1.2; slagen++; }
    else { afstand += 0.3; }
  }
  c.addEventListener("click", slag);
  c.addEventListener("touchstart", function (e) { slag(); e.preventDefault(); }, { passive: false });
  document.addEventListener("keydown", function (e) { if (e.key === " ") slag(); });

  function lus() {
    if (klaar) return;
    tik++;
    maat += 0.019 * richting;
    if (maat > 1) { maat = 1; richting = -1; }
    if (maat < 0) { maat = 0; richting = 1; }
    afstand -= 0.02;

    ctx.fillStyle = "#bfdbfe"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#e0f2fe";
    for (var b = 0; b < L / 10; b++) { var bx = 40 + (b * 60 - afstand * 6 % 600); ctx.fillRect(((bx % (B - 80)) + B - 80) % (B - 80), 100 + (b % 2) * 40, 30, 6); }
    ctx.fillStyle = "#0f9d58"; ctx.fillRect(B - 60, 0, 8, H);
    var px = 60 + afstand * 6;
    if (px > B - 90) px = B - 90;
    ctx.fillStyle = "#f97316"; ctx.fillRect(px, H / 2 - 12, 46, 24);
    ctx.fillStyle = "#334155"; ctx.fillRect(px + 46, H / 2 - 3, 24, 6);
    var bx2 = 120, bw = B - 240;
    ctx.fillStyle = "#334155"; ctx.fillRect(bx2, 60, bw, 24);
    ctx.fillStyle = "#0f9d58"; ctx.fillRect(bx2 + bw * 0.35, 60, bw * 0.3, 24);
    ctx.fillStyle = "#f6c453"; ctx.fillRect(bx2 + bw * maat - 2, 50, 5, 44);
    ctx.fillStyle = "#1b1f2a"; ctx.font = "bold 18px system-ui, sans-serif";
    ctx.fillText("Slagen " + slagen + "   Afstand " + Math.round(afstand) + " m", 16, 120);
    if (afstand >= L) { klaar = true; Speelhal.klaar({ score: tik * 16, tijdMs: tik * 16, zetten: slagen, gewonnen: true, detail: "uitgereden in " + (tik * 16 / 1000).toFixed(1) + " s" }); return; }
    raf = requestAnimationFrame(lus);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();