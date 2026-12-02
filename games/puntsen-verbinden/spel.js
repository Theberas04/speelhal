// Puntsen verbinden: trek één lijn die alle punten precies één keer aandoet.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 4, RUIM = 100, MARGE = 60, GROOT = MARGE * 2 + (N - 1) * RUIM;
  var doek = document.createElement("canvas");
  doek.width = doek.height = GROOT;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var meld = document.createElement("p");
  meld.className = "klad";
  meld.textContent = "Sleep van punt naar punt; elk punt mag maar één keer bezocht worden.";
  vlak.appendChild(meld);

  var pad, klaar, zetten, sleept;

  function punt(i) {
    return { x: MARGE + (i % N) * RUIM, y: MARGE + Math.floor(i / N) * RUIM };
  }
  function buur(a, b) {
    var x1 = a % N, y1 = Math.floor(a / N), x2 = b % N, y2 = Math.floor(b / N);
    return Math.abs(x1 - x2) + Math.abs(y1 - y2) === 1;
  }

  function nieuw() {
    pad = []; klaar = false; zetten = 0; sleept = false;
    meld.textContent = "Sleep van punt naar punt; elk punt mag maar één keer bezocht worden.";
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, GROOT, GROOT);
    stift.strokeStyle = "#2563eb"; stift.lineWidth = 8; stift.lineCap = "round";
    if (pad.length > 1) {
      stift.beginPath();
      pad.forEach(function (i, k) { var p = punt(i); if (k === 0) stift.moveTo(p.x, p.y); else stift.lineTo(p.x, p.y); });
      stift.stroke();
    }
    for (var i = 0; i < N * N; i++) {
      var p = punt(i);
      var bezocht = pad.indexOf(i) >= 0;
      stift.fillStyle = bezocht ? "#2563eb" : "#94a3b8";
      stift.beginPath(); stift.arc(p.x, p.y, 14, 0, Math.PI * 2); stift.fill();
      if (pad[0] === i) { stift.strokeStyle = "#f59e0b"; stift.lineWidth = 4; stift.beginPath(); stift.arc(p.x, p.y, 20, 0, Math.PI * 2); stift.stroke(); }
    }
    stift.fillStyle = "#1b1f2a"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Bezocht " + pad.length + " van " + (N * N), 16, 30);
  }

  function dichtbij(e) {
    var r = doek.getBoundingClientRect();
    var cx = ((e.touches ? e.touches[0].clientX : e.clientX) - r.left) * (GROOT / r.width);
    var cy = ((e.touches ? e.touches[0].clientY : e.clientY) - r.top) * (GROOT / r.height);
    for (var i = 0; i < N * N; i++) { var p = punt(i); if (Math.hypot(cx - p.x, cy - p.y) < 34) return i; }
    return -1;
  }

  function start(e) {
    if (klaar) return;
    var i = dichtbij(e);
    if (i < 0) return;
    pad = [i]; zetten++;
    sleept = true;
    teken();
  }
  function beweeg(e) {
    if (!sleept || klaar) return;
    var i = dichtbij(e);
    if (i < 0) return;
    var laatste = pad[pad.length - 1];
    if (i === laatste) return;
    if (pad.length > 1 && i === pad[pad.length - 2]) { pad.pop(); teken(); return; }
    if (pad.indexOf(i) >= 0) return;
    if (!buur(i, laatste)) return;
    pad.push(i);
    teken();
    if (pad.length === N * N) {
      klaar = true;
      Speelhal.klaar({ score: 0, zetten: zetten, gewonnen: true, detail: "alle punten verbonden" });
    }
  }
  function stop() { sleept = false; }

  doek.addEventListener("mousedown", start);
  doek.addEventListener("mousemove", beweeg);
  window.addEventListener("mouseup", stop);
  doek.addEventListener("touchstart", function (e) { start(e); e.preventDefault(); }, { passive: false });
  doek.addEventListener("touchmove", function (e) { beweeg(e); e.preventDefault(); }, { passive: false });
  window.addEventListener("touchend", stop);

  window.spelOpnieuw = nieuw;
  nieuw();
})();
