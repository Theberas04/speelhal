// Raket bouwen: verzamel de onderdelen voor de lancering.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 360; doek.height = 420;
  doek.style.cssText = "max-width:100%;background:#0b1230;border-radius:12px;touch-action:manipulation;display:block;margin:0 auto;";
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klein";
  klad.textContent = "Tik links of rechts om je laadbak te bewegen. Vang drie onderdelen op.";
  vlak.appendChild(klad);
  var bak, onderdelen, heb, mis, raf = null, klaar = false, teller = 0;

  function teken() {
    ctx.clearRect(0, 0, 360, 420);
    ctx.fillStyle = "#0b1230"; ctx.fillRect(0, 0, 360, 420);
    ctx.fillStyle = "#f6d24a";
    onderdelen.forEach(function (o) { ctx.fillRect(o.x - 12, o.y, 24, 18); });
    ctx.fillStyle = "#7fd1ff"; ctx.fillRect(bak - 26, 380, 52, 16);
    ctx.fillStyle = "#fff"; ctx.font = "16px sans-serif";
    ctx.fillText("Onderdelen: " + heb + " van 3", 12, 26);
    ctx.fillText("Gemist: " + mis + " van 3", 12, 48);
    ctx.fillStyle = "#cbd5e1"; for (var i = 0; i < heb; i++) ctx.fillRect(180 + i * 20, 392, 14, 6);
  }

  function lis() {
    if (klaar) return;
    teller++;
    if (teller % 55 === 0) onderdelen.push({ x: 30 + Math.random() * 300, y: -20 });
    var volgende = [];
    for (var i = 0; i < onderdelen.length; i++) {
      var o = onderdelen[i];
      o.y += 2.6;
      if (o.y > 380) {
        if (Math.abs(o.x - bak) < 30) { heb++; Speelhal.bezig(heb * 100); }
        else mis++;
        continue;
      }
      volgende.push(o);
    }
    onderdelen = volgende;
    if (heb >= 3) { klaar = true; if (raf) cancelAnimationFrame(raf); teken(); Speelhal.klaar({ score: 300, gewonnen: true, detail: "raket klaar voor lancering" }); return; }
    if (mis >= 3) { klaar = true; if (raf) cancelAnimationFrame(raf); teken(); Speelhal.klaar({ score: heb * 100, gewonnen: false, detail: heb + " onderdelen verzameld" }); return; }
    teken();
    raf = requestAnimationFrame(lis);
  }

  function stuur(links) { if (!klaar) { bak += links ? -35 : 35; if (bak < 30) bak = 30; if (bak > 330) bak = 330; } }
  function nieuw() { if (raf) cancelAnimationFrame(raf); bak = 180; onderdelen = []; heb = 0; mis = 0; teller = 0; klaar = false; Speelhal.bezig(0); teken(); raf = requestAnimationFrame(lis); }

  doek.addEventListener("click", function (e) { var r = doek.getBoundingClientRect(); stuur((e.clientX - r.left) < r.width / 2); });
  document.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") stuur(true); else if (e.key === "ArrowRight") stuur(false); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
