(function () {
  "use strict";
  // Vechtspel met combinatie's: raak de bewegende maat in het groene vak en bouw combinatie's.
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Spatie of klik als de maat in het groene vak staat.";
  vlak.appendChild(klad);

  var maat, richting, combinatie, beste, score, fouten, klaar, raf, tik;

  function nieuw() {
    maat = 0; richting = 1; combinatie = 0; beste = 0; score = 0; fouten = 0; klaar = false; tik = 0;
    Speelhal.bezig(0);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }
  function slag() {
    if (klaar) return;
    if (maat > 0.62 && maat < 0.86) { combinatie++; score += 10 * combinatie; if (combinatie > beste) beste = combinatie; }
    else { combinatie = 0; fouten++; }
    Speelhal.bezig(score);
  }
  c.addEventListener("click", slag);
  c.addEventListener("touchstart", function (e) { slag(); e.preventDefault(); }, { passive: false });
  document.addEventListener("keydown", function (e) { if (e.key === " ") slag(); });

  function lus() {
    if (klaar) return;
    tik++;
    maat += 0.014 * richting;
    if (maat > 1) { maat = 1; richting = -1; }
    if (maat < 0) { maat = 0; richting = 1; }

    ctx.fillStyle = "#eaf4ff"; ctx.fillRect(0, 0, B, H);
    var bx = 60, bw = B - 120;
    ctx.fillStyle = "#334155"; ctx.fillRect(bx, 180, bw, 40);
    ctx.fillStyle = "#0f9d58"; ctx.fillRect(bx + bw * 0.62, 180, bw * 0.24, 40);
    ctx.fillStyle = "#f6c453"; ctx.fillRect(bx + bw * maat - 3, 168, 6, 64);
    ctx.fillStyle = "#1b1f2a"; ctx.font = "bold 24px system-ui, sans-serif";
    ctx.fillText("Combinatie " + combinatie + "   Beste " + beste, 60, 90);
    ctx.font = "16px system-ui, sans-serif";
    ctx.fillText("Fouten " + fouten + " / 5   Score " + score, 60, 130);
    if (fouten >= 5) { klaar = true; Speelhal.klaar({ score: score, zetten: tik, gewonnen: false, detail: "vijf keer mis geslagen" }); return; }
    if (score >= 800) { klaar = true; Speelhal.klaar({ score: score, zetten: tik, gewonnen: true, detail: "beste combinatie " + beste }); return; }
    raf = requestAnimationFrame(lus);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();