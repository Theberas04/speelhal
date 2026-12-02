// Lijnen trekken zonder te kruisen: trek een lijn langs alle punten.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 8, punten = [], pad = [], klaar = false, begin = Date.now();
  var melding = document.createElement("p"); melding.className = "klad";
  var doek = document.createElement("canvas");
  doek.width = 360; doek.height = 300;
  doek.style.cssText = "touch-action:manipulation;max-width:100%;";
  vlak.appendChild(doek); vlak.appendChild(melding);
  var ctx = doek.getContext("2d");

  function bouw() {
    punten = [];
    var cx = 180, cy = 150, R = 120;
    for (var i = 0; i < N; i++) { var h = -Math.PI / 2 + i * Math.PI * 2 / N; punten.push({ x: cx + Math.cos(h) * R, y: cy + Math.sin(h) * R }); }
  }
  function ccw(a, b, c) { return (c.y - a.y) * (b.x - a.x) - (b.y - a.y) * (c.x - a.x); }
  function kruist(a, b, c, d) { return (ccw(a, c, d) !== ccw(b, c, d)) && (ccw(a, b, c) !== ccw(a, b, d)); }
  function botst(i, j) {
    for (var k = 0; k + 1 < pad.length; k++) {
      var a = pad[k], b = pad[k + 1];
      if (a === i || a === j || b === i || b === j) continue;
      if (kruist(punten[a], punten[b], punten[i], punten[j])) return true;
    }
    return false;
  }
  function teken() {
    ctx.clearRect(0, 0, doek.width, doek.height);
    ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 3;
    for (var k = 0; k + 1 < pad.length; k++) {
      ctx.beginPath(); ctx.moveTo(punten[pad[k]].x, punten[pad[k]].y); ctx.lineTo(punten[pad[k + 1]].x, punten[pad[k + 1]].y); ctx.stroke();
    }
    for (var i = 0; i < N; i++) {
      var bezocht = pad.indexOf(i) >= 0;
      ctx.beginPath(); ctx.arc(punten[i].x, punten[i].y, 12, 0, Math.PI * 2);
      ctx.fillStyle = bezocht ? "#2563eb" : "#e6e8f0"; ctx.fill();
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
    if (pad.indexOf(dichtst) >= 0) { melding.textContent = "Dat punt heb je al gehad."; return; }
    if (pad.length && botst(pad[pad.length - 1], dichtst)) { melding.textContent = "Die lijn zou een andere lijn kruisen."; return; }
    pad.push(dichtst); teken(); Speelhal.bezig(pad.length); melding.textContent = "";
    if (pad.length === N) {
      klaar = true; melding.textContent = "Gelukt, zonder kruisen!";
      Speelhal.klaar({ score: N, tijdMs: Date.now() - begin, zetten: N, gewonnen: true, detail: "pad langs alle punten" });
    }
  }
  doek.addEventListener("click", tik);
  function nieuw() { pad = []; klaar = false; begin = Date.now(); Speelhal.bezig(0); melding.textContent = "Tik een punt om te beginnen."; bouw(); teken(); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
