// Snake klassiek: De slang van weleer.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var MAAT = 17, tegel, doek = document.createElement("canvas"), stift;
  var slang, richting, volgende, appel, score, loop, snelheid, dood, gegeten;
  var MUREN = [];
  var MET_MUREN = false;
  doek.width = doek.height = 493;
  vlak.appendChild(doek);
  stift = doek.getContext("2d");
  tegel = doek.width / MAAT;

  function isMuur(x, y) {
    return MUREN.some(function (m) { return m.x === x && m.y === y; });
  }

  function kiesAppel() {
    var vrij = [];
    for (var y = 0; y < MAAT; y++) for (var x = 0; x < MAAT; x++) {
      if (!slang.some(function (d) { return d.x === x && d.y === y; }) && !isMuur(x, y)) vrij.push({ x: x, y: y });
    }
    appel = vrij[Math.floor(Math.random() * vrij.length)] || { x: 0, y: 0 };
  }

  function nieuw() {
    slang = [{ x: 8, y: 8 }, { x: 7, y: 8 }, { x: 6, y: 8 }];
    richting = { x: 1, y: 0 }; volgende = richting;
    score = 0; gegeten = 0; dood = false; snelheid = 150;
    MUREN = [];
    if (MET_MUREN) {
      var poging = 0;
      while (MUREN.length < 14 && poging++ < 300) {
        var m = { x: 2 + Math.floor(Math.random() * (MAAT - 4)), y: 2 + Math.floor(Math.random() * (MAAT - 4)) };
        if (m.y === 8 || slang.some(function (d) { return d.x === m.x && d.y === m.y; })) continue;
        if (MUREN.some(function (k) { return k.x === m.x && k.y === m.y; })) continue;
        MUREN.push(m);
      }
    }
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
    var raak = kop.x < 0 || kop.y < 0 || kop.x >= MAAT || kop.y >= MAAT || isMuur(kop.x, kop.y) ||
      slang.some(function (d) { return d.x === kop.x && d.y === kop.y; });
    if (raak) return einde();
    slang.unshift(kop);
    if (kop.x === appel.x && kop.y === appel.y) {
      score += 10; gegeten++;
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
    Speelhal.klaar({ score: score, zetten: gegeten, gewonnen: false, detail: "lengte " + slang.length });
  }

  function teken() {
    stift.fillStyle = "#f7f8fc";
    stift.fillRect(0, 0, doek.width, doek.height);
    stift.fillStyle = "#e8efff";
    for (var y = 0; y < MAAT; y++) for (var x = 0; x < MAAT; x++) if ((x + y) % 2 === 0) stift.fillRect(x * tegel, y * tegel, tegel, tegel);
    MUREN.forEach(function (m) {
      stift.fillStyle = "#8b93a7";
      stift.fillRect(m.x * tegel + 1, m.y * tegel + 1, tegel - 2, tegel - 2);
    });
    var mx = appel.x * tegel + tegel / 2, my = appel.y * tegel + tegel / 2;
    stift.fillStyle = "#e03b3b";
    stift.beginPath();
    stift.arc(mx, my, tegel * 0.33, 0, Math.PI * 2);
    stift.fill();
    slang.forEach(function (deel, i) {
      stift.fillStyle = i === 0 ? "#0f9d58" : "#34c37a";
      stift.beginPath();
      if (stift.roundRect) stift.roundRect(deel.x * tegel + 1, deel.y * tegel + 1, tegel - 2, tegel - 2, tegel / 4);
      else stift.rect(deel.x * tegel + 1, deel.y * tegel + 1, tegel - 2, tegel - 2);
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

  window.spelOpnieuw = nieuw;
  nieuw();
})();
