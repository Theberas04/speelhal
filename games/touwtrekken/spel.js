(function () {
  "use strict";
  // Touwtrekken: trek op het juiste ritme aan het touw.
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Spatie of klik op het ritme: raak het groene vak en trek.";
  vlak.appendChild(klad);

  var maat, pos, richting, trekken, raf, klaar, tik;

  function nieuw() {
    maat = 0; pos = 50; richting = 1; trekken = 0; raf = 0; klaar = false; tik = 0;
    Speelhal.bezig(0);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }
  function actie() {
    if (klaar) return;
    if (maat > 0.42 && maat < 0.58) { pos -= 7; trekken++; Speelhal.bezig(trekken * 20); }
    else { pos += 3; }
  }
  c.addEventListener("click", actie);
  c.addEventListener("touchstart", function (e) { actie(); e.preventDefault(); }, { passive: false });
  document.addEventListener("keydown", function (e) { if (e.key === " ") actie(); });

  function lus() {
    if (klaar) return;
    tik++;
    maat += 0.022 * richting;
    if (maat > 1) { maat = 1; richting = -1; }
    if (maat < 0) { maat = 0; richting = 1; }
    pos += 0.05;

    ctx.fillStyle = "#bbf7d0"; ctx.fillRect(0, 0, B, H);
    ctx.strokeStyle = "#334155"; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(80, H / 2); ctx.lineTo(B - 80, H / 2); ctx.stroke();
    var mid = (pos / 100) * (B - 160) + 80;
    ctx.fillStyle = "#dc2626"; ctx.fillRect(mid - 6, H / 2 - 20, 12, 40);
    // teams
    ctx.fillStyle = "#2563eb"; ctx.fillRect(80 - 20 + (pos - 50) * -1, H / 2 - 40, 30, 80);
    ctx.fillStyle = "#dc2626"; ctx.fillRect(B - 90 + (pos - 50), H / 2 - 40, 30, 80);
    // ritmebalk
    var bx = 120, bw = B - 240;
    ctx.fillStyle = "#334155"; ctx.fillRect(bx, 80, bw, 26);
    ctx.fillStyle = "#0f9d58"; ctx.fillRect(bx + bw * 0.42, 80, bw * 0.16, 26);
    ctx.fillStyle = "#f6c453"; ctx.fillRect(bx + bw * maat - 2, 70, 5, 46);
    ctx.fillStyle = "#1b1f2a"; ctx.font = "bold 18px system-ui, sans-serif";
    ctx.fillText("Trekkers: " + trekken, 16, 40);
    if (pos <= 0) { klaar = true; Speelhal.klaar({ score: trekken * 20, zetten: trekken, gewonnen: true, detail: "het andere team over de streep" }); return; }
    if (pos >= 100) { klaar = true; Speelhal.klaar({ score: trekken * 20, zetten: trekken, gewonnen: false, detail: "je bent over de streep getrokken" }); return; }
    raf = requestAnimationFrame(lus);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();