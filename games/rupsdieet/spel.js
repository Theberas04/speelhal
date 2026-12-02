// Rupsdieet: eet alles op, maar ontwijk de jager.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var maat = 15, kant = 450;
  var doek = document.createElement("canvas"), stift;
  doek.width = doek.height = kant;
  doek.style.cssText = "width:100%;max-width:450px;touch-action:none";
  vlak.appendChild(doek); stift = doek.getContext("2d");
  var tegel = kant / maat;
  var klad = document.createElement("p"); klad.className = "klad";
  klad.textContent = "Eet de bolletjes op. De jager komt dichterbij. Pijltjes of vegen.";
  vlak.appendChild(klad);
  var rups, richting, volgende, jager, bollen, score, loop, dood, tik;

  function nieuw() {
    rups = [{ x: 7, y: 7 }, { x: 6, y: 7 }, { x: 5, y: 7 }];
    richting = { x: 1, y: 0 }; volgende = richting;
    jager = { x: 12, y: 2 };
    bollen = []; score = 0; dood = false; tik = 0;
    for (var i = 0; i < 5; i++) nieuweBol();
    Speelhal.bezig(0); teken();
    clearInterval(loop);
    loop = setInterval(stap, 190);
  }

  function nieuweBol() {
    for (var poging = 0; poging < 200; poging++) {
      var x = Math.floor(Math.random() * maat), y = Math.floor(Math.random() * maat);
      if (rups.some(function (d) { return d.x === x && d.y === y; })) continue;
      if (bollen.some(function (b) { return b.x === x && b.y === y; })) continue;
      if (jager.x === x && jager.y === y) continue;
      bollen.push({ x: x, y: y }); return;
    }
    bollen.push({ x: 0, y: 0 });
  }

  function stap() {
    if (dood) return;
    tik++;
    richting = volgende;
    var kop = { x: rups[0].x + richting.x, y: rups[0].y + richting.y };
    if (kop.x < 0) kop.x = maat - 1;
    if (kop.y < 0) kop.y = maat - 1;
    if (kop.x >= maat) kop.x = 0;
    if (kop.y >= maat) kop.y = 0;
    rups.unshift(kop);
    var gegeten = false;
    bollen.forEach(function (b, i) { if (b.x === kop.x && b.y === kop.y) { bollen.splice(i, 1); gegeten = true; } });
    if (gegeten) { score += 10; Speelhal.bezig(score); nieuweBol(); if (score % 50 === 0) nieuweBol(); }
    else rups.pop();
    if (tik % 2 === 0) { // jager beweegt rustiger
      var dx = Math.sign(kop.x - jager.x), dy = Math.sign(kop.y - jager.y);
      if (Math.abs(kop.x - jager.x) > Math.abs(kop.y - jager.y)) jager.x += dx; else jager.y += dy;
    }
    // jager pakt de rups: kop of lijf
    if (rups.some(function (d) { return d.x === jager.x && d.y === jager.y; })) return einde();
    if (rups.some(function (d, i) { return i > 0 && d.x === kop.x && d.y === kop.y && i < rups.length - 1; })) return einde();
    teken();
  }

  function einde() { dood = true; clearInterval(loop); Speelhal.klaar({ score: score, gewonnen: false, detail: "gepakt op lengte " + rups.length }); }

  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, kant, kant);
    stift.fillStyle = "#e8efff";
    for (var y = 0; y < maat; y++) for (var x = 0; x < maat; x++) if ((x + y) % 2 === 0) stift.fillRect(x * tegel, y * tegel, tegel, tegel);
    bollen.forEach(function (b) {
      var mx = b.x * tegel + tegel / 2, my = b.y * tegel + tegel / 2;
      stift.fillStyle = "#0f9d58"; stift.beginPath(); stift.arc(mx, my, tegel * 0.3, 0, Math.PI * 2); stift.fill();
    });
    rups.forEach(function (d, i) {
      stift.fillStyle = i === 0 ? "#7c3aed" : "#a98bf0";
      stift.beginPath();
      stift.arc(d.x * tegel + tegel / 2, d.y * tegel + tegel / 2, tegel * (i === 0 ? 0.42 : 0.36), 0, Math.PI * 2);
      stift.fill();
    });
    // jager als gevormd beestje
    var jx = jager.x * tegel + tegel / 2, jy = jager.y * tegel + tegel / 2;
    stift.fillStyle = "#c0272d";
    stift.beginPath(); stift.arc(jx, jy, tegel * 0.44, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#ffffff";
    stift.beginPath(); stift.arc(jx - tegel * 0.13, jy - tegel * 0.1, tegel * 0.09, 0, Math.PI * 2); stift.fill();
    stift.beginPath(); stift.arc(jx + tegel * 0.13, jy - tegel * 0.1, tegel * 0.09, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#6b7280"; stift.font = "600 14px system-ui";
    stift.fillText("Score " + score, 10, 20);
  }

  function zetRichting(dx, dy) {
    if (dood || (dx === -richting.x && dy === -richting.y)) return;
    volgende = { x: dx, y: dy };
  }
  document.addEventListener("keydown", function (e) {
    var k = (e.key || "").toLowerCase();
    if (k === "arrowup" || k === "w") zetRichting(0, -1);
    else if (k === "arrowdown" || k === "s") zetRichting(0, 1);
    else if (k === "arrowleft" || k === "a") zetRichting(-1, 0);
    else if (k === "arrowright" || k === "d") zetRichting(1, 0);
  });
  var start = null;
  doek.addEventListener("touchstart", function (e) { start = e.touches[0]; }, { passive: true });
  doek.addEventListener("touchend", function (e) {
    if (!start) return;
    var t = e.changedTouches[0], dx = t.clientX - start.clientX, dy = t.clientY - start.clientY;
    if (Math.abs(dx) > Math.abs(dy)) zetRichting(dx > 0 ? 1 : -1, 0);
    else if (Math.abs(dy) > 4) zetRichting(0, dy > 0 ? 1 : -1);
    start = null;
  }, { passive: true });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
