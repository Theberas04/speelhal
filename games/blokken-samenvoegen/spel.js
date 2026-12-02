// Blokken samenvoegen: laat gelijke blokken samenvallen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KOL = 5, HOOG = 6, T = 54, B = KOL * T, H = HOOG * T + 60;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Kies een kolom met de pijltjes of door te tikken. Gelijke buren smelten samen.";
  vlak.appendChild(klad);

  var kolommen, kol, waarde, score, klaar, raf = 0, laatste = 0, toetsen;

  function nieuw() {
    kolommen = [];
    for (var i = 0; i < KOL; i++) kolommen.push([]);
    kol = 2; waarde = 2; score = 2; klaar = false; laatste = 0; toetsen = {};
    Speelhal.bezig(0); teken();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }
  function loop(ts) {
    if (klaar) return;
    if (!laatste) laatste = ts;
    var dt = Math.min(40, ts - laatste) / 16.67; laatste = ts;
    if (toetsen["arrowleft"] || toetsen["a"]) { kol = Math.max(0, kol - 1); toetsen = {}; }
    if (toetsen["arrowright"] || toetsen["d"]) { kol = Math.min(KOL - 1, kol + 1); toetsen = {}; }
    teken();
    raf = requestAnimationFrame(loop);
  }
  function laatVallen() {
    if (klaar) return;
    var k = kolommen[kol];
    if (k.length >= HOOG) { klaar = true; cancelAnimationFrame(raf); return Speelhal.klaar({ score: score, gewonnen: false, detail: "kolom vol" }); }
    k.push(waarde);
    var samen = true;
    while (samen) {
      samen = false;
      for (var i = k.length - 1; i > 0; i--) {
        if (k[i] === k[i - 1]) { k[i - 1] *= 2; k.splice(i, 1); score = Math.max(score, k[i - 1]); samen = true; }
      }
    }
    waarde = Math.random() < 0.8 ? 2 : 4;
    Speelhal.bezig(score);
    if (score >= 128) { klaar = true; cancelAnimationFrame(raf); return Speelhal.klaar({ score: score, gewonnen: true, detail: "grootste blok " + score }); }
    teken();
  }

  function teken() {
    stift.fillStyle = "#f4f6fb"; stift.fillRect(0, 0, B, H);
    for (var c = 0; c < KOL; c++) {
      stift.strokeStyle = "#d5dae5"; stift.lineWidth = 1; stift.strokeRect(c * T + 2, 60, T - 4, HOOG * T - 4);
    }
    for (var c2 = 0; c2 < KOL; c2++) for (var i = 0; i < kolommen[c2].length; i++) {
      var v = kolommen[c2][i], y = 60 + (HOOG - 1 - i) * T;
      stift.fillStyle = "hsl(" + (210 - Math.min(150, Math.log2(v) * 22)) + ", 65%, 60%)";
      stift.fillRect(c2 * T + 4, y + 4, T - 8, T - 8);
      stift.fillStyle = "#fff"; stift.font = "bold 18px system-ui, sans-serif"; stift.textAlign = "center";
      stift.fillText(v, c2 * T + T / 2, y + T / 2 + 6); stift.textAlign = "left";
    }
    stift.fillStyle = "#1b1f2a"; stift.font = "bold 16px system-ui, sans-serif";
    stift.fillText("Volgend blok: " + waarde + "   Score " + score, 12, 30);
    stift.strokeStyle = "#111"; stift.lineWidth = 3; stift.strokeRect(kol * T + 4, 60, T - 8, HOOG * T - 4);
  }

  document.addEventListener("keydown", function (e) { var k = e.key.toLowerCase(); if (k === "arrowleft" || k === "a") toetsen[k] = true; if (k === "arrowright" || k === "d") toetsen[k] = true; if (k === " ") laatVallen(); });
  doek.addEventListener("pointerdown", function (e) { var r = doek.getBoundingClientRect(); kol = Math.max(0, Math.min(KOL - 1, Math.floor((e.clientX - r.left) / r.width * KOL))); laatVallen(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
