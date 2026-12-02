(function () {
  "use strict";
  // Toernooi: acht tegenstanders, elk een snelle tik-op-tijd. Win je alles, dan ben je kampioen.
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Spatie of klik om te slaan als de maat in het groene vak is.";
  vlak.appendChild(klad);

  var ronde, maat, richting, gewonnenRondes, klaar, raf, tik, naam;

  var NAMEN = ["De Bokser", "De Tijger", "De Reus", "De Bliksem", "De Sloper", "De Slang", "De Wolf", "De Kampioen"];

  function nieuw() {
    ronde = 0; maat = 0; richting = 1; gewonnenRondes = 0; klaar = false; tik = 0;
    naam = NAMEN[0];
    Speelhal.bezig(0);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }
  function slag() {
    if (klaar) return;
    if (maat > 0.55 && maat < 0.85) {
      gewonnenRondes++; ronde++;
      if (ronde >= 8) { klaar = true; Speelhal.klaar({ score: 8, zetten: gewonnenRondes, gewonnen: true, detail: "alle acht verslagen" }); return; }
      naam = NAMEN[ronde];
    } else {
      klaar = true; Speelhal.klaar({ score: gewonnenRondes, zetten: gewonnenRondes, gewonnen: false, detail: "uitgeschakeld in ronde " + (ronde + 1) }); return;
    }
    Speelhal.bezig(ronde);
  }
  c.addEventListener("click", slag);
  c.addEventListener("touchstart", function (e) { slag(); e.preventDefault(); }, { passive: false });
  document.addEventListener("keydown", function (e) { if (e.key === " ") slag(); });

  function lus() {
    if (klaar) return;
    tik++;
    maat += 0.012 * richting;
    if (maat > 1) { maat = 1; richting = -1; }
    if (maat < 0) { maat = 0; richting = 1; }

    ctx.fillStyle = "#eaf4ff"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#1b1f2a"; ctx.font = "bold 22px system-ui, sans-serif";
    ctx.fillText("Ronde " + (ronde + 1) + " van 8 — " + naam, 40, 70);
    var bx = 60, bw = B - 120;
    ctx.fillStyle = "#334155"; ctx.fillRect(bx, 200, bw, 44);
    ctx.fillStyle = "#0f9d58"; ctx.fillRect(bx + bw * 0.55, 200, bw * 0.30, 44);
    ctx.fillStyle = "#f6c453"; ctx.fillRect(bx + bw * maat - 3, 186, 6, 72);
    ctx.font = "16px system-ui, sans-serif";
    ctx.fillText("Verslagen: " + gewonnenRondes + " van 8", 40, 300);
    raf = requestAnimationFrame(lus);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();