(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Beweeg links/rechts met pijltjes of de muis; ontwijk de vallende blokken.";
  vlak.appendChild(klad);
  var toetsen = {};
  document.addEventListener("keydown", function (e) { toetsen[e.key.toLowerCase()] = true; });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });
  var px, blokken, afstand, spawn, klaar, raf, tik;
  function nieuw() {
    px = B / 2; blokken = []; afstand = 0; spawn = 30; klaar = false; tik = 0;
    Speelhal.bezig(0);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }
  function wijs(e) {
    var r = c.getBoundingClientRect();
    var cx = e.touches ? e.touches[0].clientX : e.clientX;
    px = (cx - r.left) * (B / r.width);
  }
  c.addEventListener("mousemove", wijs);
  c.addEventListener("touchmove", function (e) { wijs(e); e.preventDefault(); }, { passive: false });
  function lus() {
    if (klaar) return;
    tik++;
    if (toetsen["arrowleft"] || toetsen["a"]) px -= 7;
    if (toetsen["arrowright"] || toetsen["d"]) px += 7;
    if (px < 20) px = 20; if (px > B - 20) px = B - 20;
    var snel = 3 + afstand / 2500;
    afstand += 0.14;
    spawn--;
    if (spawn <= 0) {
      spawn = 26 + Math.floor(Math.random() * 26);
      blokken.push({ x: 20 + Math.random() * (B - 40), y: -20, vy: snel });
    }
    for (var i = blokken.length - 1; i >= 0; i--) {
      var b = blokken[i];
      b.y += b.vy;
      if (b.y > H + 20) { blokken.splice(i, 1); continue; }
      if (Math.abs(b.x - px) < 22 && b.y > H - 60 && b.y < H - 12) {
        klaar = true; Speelhal.klaar({ score: Math.round(afstand * 10), zetten: tik, gewonnen: false, detail: "geraakt door een blok" }); return;
      }
    }
    ctx.fillStyle = "#eaf4ff"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#c0272d";
    for (var j = 0; j < blokken.length; j++) ctx.fillRect(blokken[j].x - 14, blokken[j].y, 28, 22);
    ctx.fillStyle = "#2563eb";
    ctx.fillRect(px - 16, H - 52, 32, 34);
    ctx.fillStyle = "#1b1f2a"; ctx.font = "bold 18px system-ui, sans-serif";
    ctx.fillText(Math.round(afstand * 10) + " pt", 16, 28);
    Speelhal.bezig(Math.round(afstand * 10));
    if (afstand * 10 >= 1500) { klaar = true; Speelhal.klaar({ score: Math.round(afstand * 10), zetten: tik, gewonnen: true, detail: "1500 punten overleefd" }); return; }
    raf = requestAnimationFrame(lus);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();