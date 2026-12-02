// Laserdoolhof: leg spiegels zodat de laser het doel raakt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KOL = 8, RIJ = 6, T = 56, B = KOL * T, H = RIJ * T;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik op een vak om een spiegel te plaatsen of te draaien. Laat de laser het doel raken.";
  vlak.appendChild(klad);

  var spiegels, bron, doel, klaar, raf = 0, laatste = 0, beginTijd;

  function nieuw() {
    spiegels = {};
    bron = { r: 2, richting: 1 };
    doel = { r: 4, c: 7 };
    klaar = false; laatste = 0; beginTijd = performance.now();
    Speelhal.bezig(0); teken();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }
  function loop(ts) { if (klaar) return; laatste = ts; teken(); raf = requestAnimationFrame(loop); }

  function pad() {
    var r = bron.r, c = 0, dx = bron.richting, dy = 0, punten = [{ r: r, c: c }], stappen = 0;
    while (stappen++ < 200) {
      var s = spiegels[r + "," + c];
      if (s === "/") { var t = dx; dx = -dy; dy = -t; }
      else if (s === "\\") { var t2 = dx; dx = dy; dy = t2; }
      r += dy; c += dx;
      if (r < 0 || r >= RIJ || c < 0 || c >= KOL) break;
      punten.push({ r: r, c: c });
      if (r === doel.r && c === doel.c) return { punten: punten, geraakt: true };
    }
    return { punten: punten, geraakt: false };
  }

  function teken() {
    var uit = pad();
    stift.fillStyle = "#101826"; stift.fillRect(0, 0, B, H);
    for (var r = 0; r < RIJ; r++) for (var c = 0; c < KOL; c++) { stift.strokeStyle = "#1e2a40"; stift.strokeRect(c * T, r * T, T, T); }
    stift.fillStyle = "#f4c020"; stift.fillRect(0, bron.r * T + T / 2 - 8, 8, 16);
    stift.fillStyle = "#22c55e"; stift.beginPath(); stift.arc(doel.c * T + T / 2, doel.r * T + T / 2, 14, 0, Math.PI * 2); stift.fill();
    Object.keys(spiegels).forEach(function (k) {
      var p = k.split(","), r = Number(p[0]), c = Number(p[1]);
      stift.strokeStyle = "#dfe6ee"; stift.lineWidth = 4; stift.beginPath();
      if (spiegels[k] === "/") { stift.moveTo(c * T + 10, r * T + T - 10); stift.lineTo(c * T + T - 10, r * T + 10); }
      else { stift.moveTo(c * T + 10, r * T + 10); stift.lineTo(c * T + T - 10, r * T + T - 10); }
      stift.stroke();
    });
    stift.strokeStyle = "#e23b3b"; stift.lineWidth = 3; stift.beginPath();
    uit.punten.forEach(function (p, i) { var x = p.c * T + T / 2, y = p.r * T + T / 2; if (i === 0) stift.moveTo(x, y); else stift.lineTo(x, y); });
    stift.stroke();
    stift.fillStyle = "#fff"; stift.font = "bold 16px system-ui, sans-serif";
    stift.fillText(uit.geraakt ? "Doel geraakt!" : "Nog niet bij het doel", 12, 24);
  }

  doek.addEventListener("pointerdown", function (e) {
    if (klaar) return;
    var rect = doek.getBoundingClientRect();
    var c = Math.floor((e.clientX - rect.left) / rect.width * KOL), r = Math.floor((e.clientY - rect.top) / rect.height * RIJ);
    if (r === bron.r && c === 0) return;
    if (r === doel.r && c === doel.c) return;
    var k = r + "," + c;
    var nu = spiegels[k];
    if (nu === undefined) spiegels[k] = "/";
    else if (nu === "/") spiegels[k] = "\\";
    else delete spiegels[k];
    if (pad().geraakt) { klaar = true; cancelAnimationFrame(raf); Speelhal.klaar({ score: Math.max(50, 500 - Math.round((performance.now() - beginTijd) / 1000) * 5), tijdMs: performance.now() - beginTijd, gewonnen: true, detail: "laser bij het doel" }); }
    teken();
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
