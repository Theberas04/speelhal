// Buizen verbinden: draai de buizen zodat het water doorstroomt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KOL = 6, RIJ = 6, T = 58, B = KOL * T, H = RIJ * T;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik op een buis om hem een kwartslag te draaien. Verbind de bron met het riool.";
  vlak.appendChild(klad);

  // verbindingen: 0=boven, 1=rechts, 2=onder, 3=links
  var buizen, klaar, raf = 0, laatste = 0, beginTijd;
  var DR = [-1, 0, 1, 0], DC = [0, 1, 0, -1];

  function nieuw() {
    buizen = [];
    for (var r = 0; r < RIJ; r++) { buizen.push([]); for (var c = 0; c < KOL; c++) buizen[r].push({ open: [], rot: 0 }); }
    // leg een kronkelpad van linksboven naar rechtsonder
    var r2 = 0, c2 = 0, richting = 1, vorige = -1;
    while (!(r2 === RIJ - 1 && c2 === KOL - 1)) {
      var volgende;
      if (r2 === 0 && c2 < KOL - 1 && richting === 1) volgende = 1;
      else if (c2 === KOL - 1) volgende = 2;
      else if (r2 === RIJ - 1) volgende = 1;
      else volgende = Math.random() < 0.5 ? 1 : 2;
      buizen[r2][c2].open.push(volgende);
      if (vorige >= 0) buizen[r2][c2].open.push(vorige);
      vorige = (volgende + 2) % 4;
      r2 += DR[volgende]; c2 += DC[volgende];
    }
    buizen[RIJ - 1][KOL - 1].open.push(3);
    // vul lege vakken met willekeurige bochten
    for (var r3 = 0; r3 < RIJ; r3++) for (var c3 = 0; c3 < KOL; c3++) {
      if (!buizen[r3][c3].open.length) { var a = Math.floor(Math.random() * 4); buizen[r3][c3].open = [a, (a + 1) % 4]; }
      buizen[r3][c3].rot = Math.floor(Math.random() * 4);
    }
    klaar = false; laatste = 0; beginTijd = performance.now();
    Speelhal.bezig(0); teken();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }
  function openingen(r, c) { return buizen[r][c].open.map(function (o) { return (o + buizen[r][c].rot) % 4; }); }
  function stroomt() {
    var gezien = {}, stapel = [{ r: 0, c: 0 }], budget = 0;
    if (openingen(0, 0).indexOf(3) < 0) return false;
    gezien["0,0"] = true;
    while (stapel.length && budget++ < 400) {
      var p = stapel.pop();
      var op = openingen(p.r, p.c);
      for (var i = 0; i < op.length; i++) {
        var nr = p.r + DR[op[i]], nc = p.c + DC[op[i]];
        if (nr < 0 || nc < 0 || nr >= RIJ || nc >= KOL) continue;
        if (openingen(nr, nc).indexOf((op[i] + 2) % 4) < 0) continue;
        if (!gezien[nr + "," + nc]) { gezien[nr + "," + nc] = true; stapel.push({ r: nr, c: nc }); }
      }
    }
    return !!gezien[(RIJ - 1) + "," + (KOL - 1)];
  }

  function loop(ts) { if (klaar) return; laatste = ts; teken(); raf = requestAnimationFrame(loop); }

  function teken() {
    var klaarPad = stroomt();
    stift.fillStyle = "#101826"; stift.fillRect(0, 0, B, H);
    for (var r = 0; r < RIJ; r++) for (var c = 0; c < KOL; c++) {
      var x = c * T + T / 2, y = r * T + T / 2;
      stift.strokeStyle = "#3b4a63"; stift.lineWidth = 8;
      openingen(r, c).forEach(function (o) {
        stift.beginPath(); stift.moveTo(x, y);
        stift.lineTo(x + DC[o] * T / 2, y + DR[o] * T / 2); stift.stroke();
      });
      stift.fillStyle = "#3b4a63"; stift.beginPath(); stift.arc(x, y, 8, 0, Math.PI * 2); stift.fill();
    }
    stift.fillStyle = "#2f9de0"; stift.beginPath(); stift.arc(T / 2, T / 2, 12, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#22c55e"; stift.beginPath(); stift.arc((KOL - 1) * T + T / 2, (RIJ - 1) * T + T / 2, 12, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#fff"; stift.font = "bold 16px system-ui, sans-serif";
    stift.fillText(klaarPad ? "Het water stroomt!" : "Draai de buizen tot het water loopt", 12, 22);
  }

  doek.addEventListener("pointerdown", function (e) {
    if (klaar) return;
    var rect = doek.getBoundingClientRect();
    var c = Math.floor((e.clientX - rect.left) / rect.width * KOL), r = Math.floor((e.clientY - rect.top) / rect.height * RIJ);
    if (r < 0 || c < 0 || r >= RIJ || c >= KOL) return;
    buizen[r][c].rot = (buizen[r][c].rot + 1) % 4;
    if (stroomt()) { klaar = true; cancelAnimationFrame(raf); Speelhal.klaar({ score: Math.max(50, 500 - Math.round((performance.now() - beginTijd) / 1000) * 5), tijdMs: performance.now() - beginTijd, gewonnen: true, detail: "water bij het riool" }); }
    teken();
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
