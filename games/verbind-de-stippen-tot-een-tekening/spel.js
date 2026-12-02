// Verbind de stippen tot een tekening: tik de genummerde stippen op volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 10, punten = [], volgende = 0, klaar = false, begin = Date.now();
  var melding = document.createElement("p"); melding.className = "klad";
  var doek = document.createElement("canvas");
  doek.width = 360; doek.height = 300;
  doek.style.cssText = "touch-action:manipulation;max-width:100%;";
  vlak.appendChild(doek); vlak.appendChild(melding);
  var ctx = doek.getContext("2d");

  function bouw() {
    punten = [];
    var cx = 180, cy = 150, R = 122, r = 52;
    for (var i = 0; i < N; i++) {
      var h = -Math.PI / 2 + i * Math.PI * 2 / N;
      var rad = (i % 2 === 0) ? R : r;
      punten.push({ x: cx + Math.cos(h) * rad, y: cy + Math.sin(h) * rad });
    }
  }
  function teken() {
    ctx.clearRect(0, 0, doek.width, doek.height);
    ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 3;
    for (var i = 1; i < volgende; i++) {
      ctx.beginPath(); ctx.moveTo(punten[i - 1].x, punten[i - 1].y); ctx.lineTo(punten[i].x, punten[i].y); ctx.stroke();
    }
    for (i = 0; i < N; i++) {
      ctx.beginPath(); ctx.arc(punten[i].x, punten[i].y, 13, 0, Math.PI * 2);
      ctx.fillStyle = i < volgende ? "#2563eb" : "#e6e8f0"; ctx.fill();
      ctx.fillStyle = i < volgende ? "#fff" : "#1b1f2a";
      ctx.font = "bold 13px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(String(i + 1), punten[i].x, punten[i].y);
    }
  }
  function tik(e) {
    if (klaar) return;
    var r = doek.getBoundingClientRect();
    var cx = (e.clientX - r.left) * (doek.width / r.width);
    var cy = (e.clientY - r.top) * (doek.height / r.height);
    var dichtst = -1, dd = 1e9;
    for (var i = 0; i < N; i++) { var dx = punten[i].x - cx, dy = punten[i].y - cy, d = dx * dx + dy * dy; if (d < dd) { dd = d; dichtst = i; } }
    if (Math.sqrt(dd) > 32) return;
    if (dichtst === volgende) {
      volgende++; teken(); Speelhal.bezig(volgende);
      if (volgende >= N) {
        klaar = true; melding.textContent = "Mooi, de tekening is klaar!";
        Speelhal.klaar({ score: N, tijdMs: Date.now() - begin, zetten: N, gewonnen: true, detail: "alle stippen verbonden" });
      }
    } else { melding.textContent = "Tik nu stip " + (volgende + 1) + "."; }
  }
  doek.addEventListener("click", tik);
  function nieuw() { volgende = 0; klaar = false; begin = Date.now(); Speelhal.bezig(0); melding.textContent = "Tik de stippen in de volgorde 1, 2, 3, ..."; bouw(); teken(); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
