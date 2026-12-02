// Slangen in het donker: Slang met alleen zicht om je heen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var maat = 17, donker = true, muren = false;
  var doek = document.createElement("canvas"), stift;
  var kant = Math.floor(442 / maat) * maat;
  doek.width = doek.height = kant;
  doek.style.cssText = "width:100%;max-width:442px;touch-action:none";
  vlak.appendChild(doek); stift = doek.getContext("2d");
  var tegel = kant / maat;
  var klad = document.createElement("p"); klad.className = "klad";
  klad.textContent = "Stuur de slang naar het eten. Pijltjes of vegen.";
  vlak.appendChild(klad);
  var slang, richting, volgende, eten, score, loop, dood, wand, straal;

  function isWand(x, y) { return wand[y * maat + x] === true; }

  function nieuw() {
    wand = new Array(maat * maat).fill(false);
    if (muren) {
      for (var i = 0; i < 8; i++) {
        var wx = 3 + Math.floor(Math.random() * (maat - 6));
        var wy = 3 + Math.floor(Math.random() * (maat - 8));
        var len = 2 + Math.floor(Math.random() * 3);
        for (var j = 0; j < len; j++) wand[(wy + j) * maat + wx] = true;
      }
    }
    slang = [{ x: 3, y: Math.floor(maat / 2) }, { x: 2, y: Math.floor(maat / 2) }, { x: 1, y: Math.floor(maat / 2) }];
    richting = { x: 1, y: 0 }; volgende = richting; score = 0; dood = false;
    straal = donker ? 3.2 : 99;
    kiesEten();
    Speelhal.bezig(0); teken();
    clearInterval(loop);
    loop = setInterval(stap, 150);
  }

  function kiesEten() {
    var vrij = [];
    for (var y = 0; y < maat; y++) for (var x = 0; x < maat; x++) {
      if (isWand(x, y)) continue;
      var bezet = slang.some(function (d) { return d.x === x && d.y === y; });
      if (!bezet) vrij.push({ x: x, y: y });
    }
    eten = vrij[Math.floor(Math.random() * vrij.length)] || { x: 0, y: 0 };
  }

  function stap() {
    if (dood) return;
    richting = volgende;
    var kop = { x: slang[0].x + richting.x, y: slang[0].y + richting.y };
    var raak = kop.x < 0 || kop.y < 0 || kop.x >= maat || kop.y >= maat || isWand(kop.x, kop.y) ||
      slang.some(function (d) { return d.x === kop.x && d.y === kop.y; });
    if (raak) return einde();
    slang.unshift(kop);
    if (kop.x === eten.x && kop.y === eten.y) { score += 10; Speelhal.bezig(score); kiesEten(); }
    else slang.pop();
    teken();
  }

  function einde() { dood = true; clearInterval(loop); Speelhal.klaar({ score: score, gewonnen: false, detail: "lengte " + slang.length }); }

  function teken() {
    stift.fillStyle = donker ? "#04060d" : "#f7f8fc";
    stift.fillRect(0, 0, kant, kant);
    if (!donker) {
      stift.fillStyle = "#e8efff";
      for (var y = 0; y < maat; y++) for (var x = 0; x < maat; x++) if ((x + y) % 2 === 0) stift.fillRect(x * tegel, y * tegel, tegel, tegel);
    }
    // muren
    stift.fillStyle = "#556080";
    for (var wy = 0; wy < maat; wy++) for (var wx = 0; wx < maat; wx++) if (isWand(wx, wy)) stift.fillRect(wx * tegel + 1, wy * tegel + 1, tegel - 2, tegel - 2);
    // eten als vorm
    var mx = eten.x * tegel + tegel / 2, my = eten.y * tegel + tegel / 2;
    stift.fillStyle = "#e03b3b"; stift.beginPath(); stift.arc(mx, my, tegel * 0.34, 0, Math.PI * 2); stift.fill();
    // slang met zichtbaarheid
    var hx = slang[0].x, hy = slang[0].y;
    slang.forEach(function (d, i) {
      var zicht = donker ? (Math.abs(d.x - hx) + Math.abs(d.y - hy) <= straal) : true;
      if (!zicht) return;
      stift.fillStyle = i === 0 ? "#0f9d58" : "#34c37a";
      stift.beginPath();
      stift.roundRect ? stift.roundRect(d.x * tegel + 1, d.y * tegel + 1, tegel - 2, tegel - 2, tegel / 4) : stift.rect(d.x * tegel + 1, d.y * tegel + 1, tegel - 2, tegel - 2);
      stift.fill();
    });
    if (donker) {
      // zachte lichtrand rond het hoofd
      var g = stift.createRadialGradient(hx * tegel + tegel / 2, hy * tegel + tegel / 2, tegel, hx * tegel + tegel / 2, hy * tegel + tegel / 2, straal * tegel);
      g.addColorStop(0, "rgba(255,240,180,0.12)"); g.addColorStop(1, "rgba(0,0,0,0.55)");
      stift.fillStyle = g; stift.fillRect(0, 0, kant, kant);
    }
    if (!donker) { stift.fillStyle = "#6b7280"; stift.font = "600 13px system-ui"; stift.fillText("Score " + score, 8, 18); }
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
