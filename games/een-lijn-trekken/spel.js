// Een lijn trekken: trek één lijn die elk vakje van het rooster precies één keer raakt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var K = 4, Rg = 4, CEL = 84;
  var doek = document.createElement("canvas");
  doek.width = K * CEL; doek.height = Rg * CEL;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var meld = document.createElement("p");
  meld.className = "klad";
  meld.textContent = "Sleep van vakje naar vakje; elk vakje mag maar één keer.";
  vlak.appendChild(meld);

  var pad, klaar, zetten, sleept;

  function nieuw() {
    pad = []; klaar = false; zetten = 0; sleept = false;
    Speelhal.bezig(0);
    teken();
  }
  function buur(a, b) {
    var x1 = a % K, y1 = Math.floor(a / K), x2 = b % K, y2 = Math.floor(b / K);
    return Math.abs(x1 - x2) + Math.abs(y1 - y2) === 1;
  }

  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, doek.width, doek.height);
    for (var i = 0; i < K * Rg; i++) {
      var x = (i % K) * CEL, y = Math.floor(i / K) * CEL;
      stift.fillStyle = pad.indexOf(i) >= 0 ? "#dbeafe" : "#ffffff";
      stift.fillRect(x + 3, y + 3, CEL - 6, CEL - 6);
      stift.strokeStyle = "#cbd5e1"; stift.strokeRect(x + 3, y + 3, CEL - 6, CEL - 6);
    }
    stift.strokeStyle = "#2563eb"; stift.lineWidth = 10; stift.lineCap = "round";
    if (pad.length > 1) {
      stift.beginPath();
      pad.forEach(function (i, k) {
        var px = (i % K) * CEL + CEL / 2, py = Math.floor(i / K) * CEL + CEL / 2;
        if (k === 0) stift.moveTo(px, py); else stift.lineTo(px, py);
      });
      stift.stroke();
    }
    if (pad.length) {
      var s = pad[0], sx = (s % K) * CEL + CEL / 2, sy = Math.floor(s / K) * CEL + CEL / 2;
      stift.fillStyle = "#f59e0b"; stift.beginPath(); stift.arc(sx, sy, 12, 0, Math.PI * 2); stift.fill();
    }
    stift.fillStyle = "#1b1f2a"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Gevuld " + pad.length + " van " + (K * Rg), 16, 30);
  }

  function cel(e) {
    var r = doek.getBoundingClientRect();
    var cx = ((e.touches ? e.touches[0].clientX : e.clientX) - r.left) * (doek.width / r.width);
    var cy = ((e.touches ? e.touches[0].clientY : e.clientY) - r.top) * (doek.height / r.height);
    var x = Math.floor(cx / CEL), y = Math.floor(cy / CEL);
    if (x < 0 || y < 0 || x >= K || y >= Rg) return -1;
    return y * K + x;
  }

  function start(e) {
    if (klaar) return;
    var i = cel(e);
    if (i < 0) return;
    pad = [i]; zetten++; sleept = true; teken();
  }
  function beweeg(e) {
    if (!sleept || klaar) return;
    var i = cel(e);
    if (i < 0) return;
    var laatste = pad[pad.length - 1];
    if (i === laatste) return;
    if (pad.length > 1 && i === pad[pad.length - 2]) { pad.pop(); teken(); return; }
    if (pad.indexOf(i) >= 0 || !buur(i, laatste)) return;
    pad.push(i);
    teken();
    if (pad.length === K * Rg) {
      klaar = true;
      Speelhal.klaar({ score: 0, zetten: zetten, gewonnen: true, detail: "alle vakjes met één lijn" });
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
