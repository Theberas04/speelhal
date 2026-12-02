// Draaischijf: laat de spinner zo lang mogelijk draaien.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 380, H = 380, CX = B / 2, CY = H / 2;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik of druk op de spatie op het juiste moment in de draairichting om sneller te gaan.";
  vlak.appendChild(klad);

  var hoek, omega, toeren, totaal, klaar, raf = 0, laatste = 0;

  function nieuw() {
    hoek = 0; omega = 0; toeren = 0; totaal = 0; klaar = false; laatste = 0;
    Speelhal.bezig(0); teken();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }

  function loop(ts) {
    if (klaar) return;
    if (!laatste) laatste = ts;
    var dt = Math.min(40, ts - laatste) / 16.67; laatste = ts;
    stap(dt);
    if (klaar) return;
    teken();
    raf = requestAnimationFrame(loop);
  }

  function stap(dt) {
    omega *= Math.pow(0.994, dt);
    hoek += omega * dt;
    totaal += Math.abs(omega) * dt;
    toeren = totaal / (Math.PI * 2);
    Speelhal.bezig(Math.floor(toeren * 10));
    if (Math.abs(omega) < 0.03) {
      klaar = true; cancelAnimationFrame(raf);
      Speelhal.klaar({ score: Math.floor(toeren * 10), gewonnen: toeren >= 5, detail: Math.floor(toeren) + " toeren" });
    }
  }

  function spin(richting) {
    if (klaar) return;
    omega += 0.28 * richting;
    omega = Math.max(-0.75, Math.min(0.75, omega));
  }

  function teken() {
    stift.fillStyle = "#1a2233"; stift.fillRect(0, 0, B, H);
    stift.save(); stift.translate(CX, CY); stift.rotate(hoek);
    for (var i = 0; i < 8; i++) {
      stift.fillStyle = i % 2 ? "#2f9de0" : "#e2374a";
      stift.beginPath(); stift.moveTo(0, 0);
      stift.arc(0, 0, 120, i * Math.PI / 4, (i + 1) * Math.PI / 4);
      stift.closePath(); stift.fill();
    }
    stift.fillStyle = "#fff"; stift.beginPath(); stift.arc(0, 0, 34, 0, Math.PI * 2); stift.fill();
    stift.restore();
    stift.fillStyle = "#1b1f2a"; stift.font = "bold 16px system-ui, sans-serif";
    stift.fillText("Toeren " + Math.floor(toeren), 14, 26);
  }

  function richtingVanPunt(e) {
    var r = doek.getBoundingClientRect();
    var p = e.touches ? e.touches[0] : e;
    var x = (p.clientX - r.left) * B / r.width - CX, y = (p.clientY - r.top) * H / r.height - CY;
    var a = Math.atan2(y, x) - hoek;
    return Math.cos(a) >= 0 ? 1 : -1;
  }
  doek.addEventListener("pointerdown", function (e) { spin(richtingVanPunt(e)); });
  document.addEventListener("keydown", function (e) { if (e.key === " ") spin(Math.cos(hoek) >= 0 ? 1 : -1); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
