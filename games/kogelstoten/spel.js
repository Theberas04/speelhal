// Kogelstoten: stop de krachtmeter op het juiste moment.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 360; doek.height = 420;
  doek.style.cssText = "max-width:100%;background:#dbeafe;border-radius:12px;touch-action:manipulation;display:block;margin:0 auto;";
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klein";
  klad.textContent = "Tik op het vak als de meter op zijn hoogst is. Je hebt drie pogingen.";
  vlak.appendChild(klad);
  var meter = 0, richting = 1, poging = 0, afstanden = [], vlucht = null, raf = null, klaar = false;

  function teken() {
    ctx.clearRect(0, 0, 360, 420);
    ctx.fillStyle = "#8a6d3b"; ctx.fillRect(0, 360, 360, 60);
    ctx.fillStyle = "#1f2937"; ctx.font = "16px sans-serif";
    ctx.fillText("Poging " + Math.min(poging + 1, 3) + " van 3", 16, 30);
    ctx.fillText("Beste: " + (afstanden.length ? Math.max.apply(null, afstanden) : 0) + " meter", 16, 54);
    ctx.fillStyle = "#cbd5e1"; ctx.fillRect(40, 90, 280, 30);
    ctx.fillStyle = meter > 80 ? "#e26b6b" : "#2563eb"; ctx.fillRect(40, 90, meter * 2.8, 30);
    ctx.fillStyle = "#1f2937"; ctx.font = "14px sans-serif"; ctx.fillText("Kracht", 40, 145);
    if (vlucht) {
      var t = vlucht.t / 60, x = 60 + t * 260, y = 340 - Math.sin(t * Math.PI) * 200;
      ctx.fillStyle = "#444"; ctx.beginPath(); ctx.arc(x, y, 12, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = "#444"; ctx.beginPath(); ctx.arc(60, 348, 12, 0, Math.PI * 2); ctx.fill();
    }
    for (var i = 0; i < afstanden.length; i++) {
      ctx.fillStyle = "#2563eb"; ctx.fillRect(60 + afstanden[i] * 2.6, 388, 4, 12);
    }
  }

  function lis() {
    if (klaar) return;
    if (vlucht) {
      vlucht.t++;
      if (vlucht.t > 60) {
        afstanden.push(vlucht.dist);
        Speelhal.bezig(Math.max.apply(null, afstanden));
        vlucht = null; poging++;
        if (poging >= 3) { klaar = true; teken(); Speelhal.klaar({ score: Math.max.apply(null, afstanden), gewonnen: true, detail: "verste worp " + Math.max.apply(null, afstanden) + " meter" }); return; }
      }
    } else {
      meter += richting * 3;
      if (meter > 100) { meter = 100; richting = -1; }
      if (meter < 0) { meter = 0; richting = 1; }
    }
    teken();
    raf = requestAnimationFrame(lis);
  }

  function tik() {
    if (klaar || vlucht) return;
    vlucht = { t: 0, dist: Math.round(meter) };
  }

  function nieuw() {
    if (raf) cancelAnimationFrame(raf);
    meter = 0; richting = 1; poging = 0; afstanden = []; vlucht = null; klaar = false;
    Speelhal.bezig(0);
    teken();
    raf = requestAnimationFrame(lis);
  }

  doek.addEventListener("click", tik);
  document.addEventListener("keydown", function (e) { if (e.key === " ") tik(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
