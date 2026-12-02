// Dierenlegpuzzel: klik twee stukjes om ze te wisselen en leg zo het dier.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 420, N = 3, TS = B / N;
  var doek = document.createElement("canvas");
  doek.width = doek.height = B;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Klik twee stukjes om ze van plaats te ruilen tot het dier klopt.";
  vlak.appendChild(klad);

  var bron = document.createElement("canvas");
  bron.width = bron.height = B;
  var volg, eerste, klaar, zetten;

  function tekenDier(s) {
    s.fillStyle = "#e5e7eb"; s.fillRect(0, 0, B, B);
    s.fillStyle = "#94a3b8";
    s.beginPath(); s.ellipse(B / 2, B * 0.62, B * 0.30, B * 0.22, 0, 0, Math.PI * 2); s.fill();
    s.fillStyle = "#64748b";
    s.beginPath(); s.arc(B / 2, B * 0.33, B * 0.17, 0, Math.PI * 2); s.fill();
    s.beginPath(); s.moveTo(B / 2 - B * 0.16, B * 0.22); s.lineTo(B / 2 - B * 0.06, B * 0.10); s.lineTo(B / 2 - B * 0.02, B * 0.24); s.closePath(); s.fill();
    s.beginPath(); s.moveTo(B / 2 + B * 0.16, B * 0.22); s.lineTo(B / 2 + B * 0.06, B * 0.10); s.lineTo(B / 2 + B * 0.02, B * 0.24); s.closePath(); s.fill();
    s.fillStyle = "#111827";
    s.beginPath(); s.arc(B / 2 - B * 0.06, B * 0.32, 6, 0, Math.PI * 2); s.fill();
    s.beginPath(); s.arc(B / 2 + B * 0.06, B * 0.32, 6, 0, Math.PI * 2); s.fill();
    s.beginPath(); s.moveTo(B / 2 - 8, B * 0.40); s.lineTo(B / 2 + 8, B * 0.40); s.lineTo(B / 2, B * 0.44); s.closePath(); s.fill();
    s.strokeStyle = "#64748b"; s.lineWidth = 12;
    s.beginPath(); s.arc(B * 0.80, B * 0.72, B * 0.14, Math.PI * 1.1, Math.PI * 2.1); s.stroke();
  }
  tekenDier(bron.getContext("2d"));

  function nieuw() {
    volg = [];
    for (var i = 0; i < N * N; i++) volg.push(i);
    for (var j = volg.length - 1; j > 0; j--) {
      var k = Math.floor(Math.random() * (j + 1)), t = volg[j]; volg[j] = volg[k]; volg[k] = t;
    }
    var opgelost = true;
    for (var m = 0; m < volg.length; m++) if (volg[m] !== m) opgelost = false;
    if (opgelost) { var t2 = volg[0]; volg[0] = volg[1]; volg[1] = t2; }
    eerste = -1; klaar = false; zetten = 0;
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    for (var slot = 0; slot < N * N; slot++) {
      var sx = (slot % N) * TS, sy = Math.floor(slot / N) * TS;
      var bron6 = volg[slot];
      var bx = (bron6 % N) * TS, by = Math.floor(bron6 / N) * TS;
      stift.drawImage(bron, bx, by, TS, TS, sx, sy, TS, TS);
      stift.strokeStyle = "#1b1f2a"; stift.lineWidth = 2; stift.strokeRect(sx, sy, TS, TS);
      if (slot === eerste) { stift.strokeStyle = "#f59e0b"; stift.lineWidth = 5; stift.strokeRect(sx + 3, sy + 3, TS - 6, TS - 6); }
    }
  }

  function klik(e) {
    if (klaar) return;
    var r = doek.getBoundingClientRect();
    var cx = ((e.touches ? e.touches[0].clientX : e.clientX) - r.left) * (B / r.width);
    var cy = ((e.touches ? e.touches[0].clientY : e.clientY) - r.top) * (B / r.height);
    var x = Math.floor(cx / TS), y = Math.floor(cy / TS);
    if (x < 0 || y < 0 || x >= N || y >= N) return;
    var slot = y * N + x;
    if (eerste < 0) { eerste = slot; teken(); return; }
    var t = volg[eerste]; volg[eerste] = volg[slot]; volg[slot] = t;
    eerste = -1; zetten++;
    Speelhal.bezig(0);
    teken();
    var goed = true;
    for (var i = 0; i < volg.length; i++) if (volg[i] !== i) goed = false;
    if (goed) {
      klaar = true;
      Speelhal.klaar({ score: 0, zetten: zetten, gewonnen: true, detail: "dier gelegd in " + zetten + " zetten" });
    }
  }

  doek.addEventListener("click", klik);
  doek.addEventListener("touchstart", function (e) { klik(e); e.preventDefault(); }, { passive: false });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
