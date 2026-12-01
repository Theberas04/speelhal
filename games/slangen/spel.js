// Slangen: eet appels, word langer, blijf van jezelf en de rand af.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var maat = 17, tegel, doek = document.createElement("canvas"), stift;
  var slang, richting, volgende, appel, score, loop, klok, snelheid, dood;
  doek.width = doek.height = 493;
  vlak.appendChild(doek);
  stift = doek.getContext("2d");
  tegel = doek.width / maat;

  function kiesAppel() {
    var vrij = [];
    for (var y = 0; y < maat; y++) for (var x = 0; x < maat; x++) {
      if (!slang.some(function (d) { return d.x === x && d.y === y; })) vrij.push({ x: x, y: y });
    }
    appel = vrij[Math.floor(Math.random() * vrij.length)] || { x: 0, y: 0 };
  }

  function nieuw() {
    slang = [{ x: 8, y: 8 }, { x: 7, y: 8 }, { x: 6, y: 8 }];
    richting = { x: 1, y: 0 }; volgende = richting;
    score = 0; dood = false; snelheid = 150;
    kiesAppel();
    Speelhal.bezig(0);
    teken();
    clearInterval(loop);
    loop = setInterval(stap, snelheid);
  }

  function stap() {
    if (dood) return;
    richting = volgende;
    var kop = { x: slang[0].x + richting.x, y: slang[0].y + richting.y };
    var raak = kop.x < 0 || kop.y < 0 || kop.x >= maat || kop.y >= maat ||
      slang.some(function (d) { return d.x === kop.x && d.y === kop.y; });
    if (raak) return einde();
    slang.unshift(kop);
    if (kop.x === appel.x && kop.y === appel.y) {
      score += 10;
      Speelhal.bezig(score);
      if (snelheid > 70) { snelheid -= 4; clearInterval(loop); loop = setInterval(stap, snelheid); }
      kiesAppel();
    } else {
      slang.pop();
    }
    teken();
  }

  function einde() {
    dood = true;
    clearInterval(loop);
    Speelhal.klaar({ score: score, gewonnen: false, detail: "lengte " + slang.length });
  }

  function teken() {
    stift.fillStyle = "#f7f8fc";
    stift.fillRect(0, 0, doek.width, doek.height);
    stift.fillStyle = "#e8efff";
    for (var y = 0; y < maat; y++) for (var x = 0; x < maat; x++) {
      if ((x + y) % 2 === 0) stift.fillRect(x * tegel, y * tegel, tegel, tegel);
    }
    // De appel tekenen en niet typen: een emoji in een canvas valt afhankelijk van
    // het lettertype weg, en dan zie je niet waar je naartoe moet.
    var mx = appel.x * tegel + tegel / 2, my = appel.y * tegel + tegel / 2;
    stift.fillStyle = "#e03b3b";
    stift.beginPath();
    stift.arc(mx, my, tegel * 0.33, 0, Math.PI * 2);
    stift.fill();
    stift.fillStyle = "#0f9d58";
    stift.beginPath();
    stift.ellipse ? stift.ellipse(mx + tegel * 0.16, my - tegel * 0.32, tegel * 0.16, tegel * 0.07, -0.5, 0, Math.PI * 2)
      : stift.arc(mx + tegel * 0.16, my - tegel * 0.32, tegel * 0.1, 0, Math.PI * 2);
    stift.fill();
    slang.forEach(function (deel, i) {
      stift.fillStyle = i === 0 ? "#0f9d58" : "#34c37a";
      stift.beginPath();
      stift.roundRect ? stift.roundRect(deel.x * tegel + 1, deel.y * tegel + 1, tegel - 2, tegel - 2, tegel / 4)
        : stift.rect(deel.x * tegel + 1, deel.y * tegel + 1, tegel - 2, tegel - 2);
      stift.fill();
    });
  }

  function zetRichting(dx, dy) {
    if (dood || (dx === -richting.x && dy === -richting.y)) return;
    volgende = { x: dx, y: dy };
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowup" || k === "w") zetRichting(0, -1);
    else if (k === "arrowdown" || k === "s") zetRichting(0, 1);
    else if (k === "arrowleft" || k === "a") zetRichting(-1, 0);
    else if (k === "arrowright" || k === "d") zetRichting(1, 0);
  });
  var beginAanraking = null;
  doek.addEventListener("touchstart", function (e) { beginAanraking = e.touches[0]; }, { passive: true });
  doek.addEventListener("touchend", function (e) {
    if (!beginAanraking) return;
    var t = e.changedTouches[0], dx = t.clientX - beginAanraking.clientX, dy = t.clientY - beginAanraking.clientY;
    if (Math.abs(dx) > Math.abs(dy)) zetRichting(dx > 0 ? 1 : -1, 0);
    else zetRichting(0, dy > 0 ? 1 : -1);
    beginAanraking = null;
  }, { passive: true });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
