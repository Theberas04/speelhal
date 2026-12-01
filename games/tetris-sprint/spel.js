// Tetris sprint: Veertig rijen zo snel mogelijk.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KOL = 10, RIJ = 20, CEL = 24, ZIJ = 0;
  var doek = document.createElement("canvas");
  doek.width = KOL * CEL + ZIJ; doek.height = RIJ * CEL;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var SPRINT = true, DOEL = 40;
  var VORMEN = [
    [[1,1,1,1]], [[1,1],[1,1]], [[0,1,0],[1,1,1]],
    [[1,1,1],[1,0,0]], [[1,1,1],[0,0,1]], [[0,1,1],[1,1,0]], [[1,1,0],[0,1,1]]
  ];
  var KLEUREN = ["#2563eb","#7c3aed","#0f9d58","#e03b3b","#f59e0b","#06b6d4","#db2777"];
  var bord, stuk, volgend, loop, regels, score, gedaan, beginTijd, toetsen = {};

  function draai(m) {
    var h = m.length, w = m[0].length, n = [];
    for (var x = 0; x < w; x++) { n.push([]); for (var y = h - 1; y >= 0; y--) n[x].push(m[y][x]); }
    return n;
  }

  function botst(vorm, px, py) {
    for (var y = 0; y < vorm.length; y++) for (var x = 0; x < vorm[y].length; x++) {
      if (!vorm[y][x]) continue;
      var bx = px + x, by = py + y;
      if (bx < 0 || bx >= KOL || by >= RIJ) return true;
      if (by >= 0 && bord[by][bx] >= 0) return true;
    }
    return false;
  }

  function nieuwStuk() {
    var k = Math.floor(Math.random() * VORMEN.length);
    return { vorm: VORMEN[k].map(function (r) { return r.slice(); }), kleur: k, x: Math.floor((KOL - VORMEN[k][0].length) / 2), y: 0 };
  }

  function nieuw() {
    bord = [];
    for (var y = 0; y < RIJ; y++) { var r = []; for (var x = 0; x < KOL; x++) r.push(-1); bord.push(r); }
    regels = 0; score = 0; gedaan = false; beginTijd = Date.now();
    stuk = nieuwStuk(); volgend = nieuwStuk();
    Speelhal.bezig(0);
    clearInterval(loop);
    loop = setInterval(stap, SPRINT ? 430 : 520);
    teken();
  }

  function stap() {
    if (gedaan) return;
    if (!botst(stuk.vorm, stuk.x, stuk.y + 1)) stuk.y++;
    else vergrendel();
    teken();
  }

  function vergrendel() {
    stuk.vorm.forEach(function (rij, y) {
      rij.forEach(function (v, x) {
        if (v && stuk.y + y >= 0) bord[stuk.y + y][stuk.x + x] = stuk.kleur;
      });
    });
    var gewist = 0;
    for (var y = RIJ - 1; y >= 0; y--) {
      if (bord[y].every(function (c) { return c >= 0; })) {
        bord.splice(y, 1);
        var leeg = []; for (var x = 0; x < KOL; x++) leeg.push(-1);
        bord.unshift(leeg); gewist++; y++;
      }
    }
    if (gewist) { regels += gewist; score += gewist * 10 + (gewist > 1 ? gewist * 5 : 0); Speelhal.bezig(score); }
    stuk = volgend; volgend = nieuwStuk();
    if (botst(stuk.vorm, stuk.x, stuk.y)) return einde(false);
    if (SPRINT && regels >= DOEL) return einde(true);
  }

  function einde(gewonnen) {
    gedaan = true;
    clearInterval(loop);
    var ms = Date.now() - beginTijd;
    if (SPRINT) Speelhal.klaar({ score: score, tijdMs: ms, zetten: regels, gewonnen: gewonnen, detail: regels + " van " + DOEL + " rijen" });
    else Speelhal.klaar({ score: score, zetten: regels, gewonnen: score > 0, detail: regels + " rijen" });
  }

  function teken() {
    stift.fillStyle = "#0e1117"; stift.fillRect(0, 0, doek.width, doek.height);
    for (var y = 0; y < RIJ; y++) for (var x = 0; x < KOL; x++) {
      if (bord[y][x] >= 0) { stift.fillStyle = KLEUREN[bord[y][x]]; stift.fillRect(x * CEL + 1, y * CEL + 1, CEL - 2, CEL - 2); }
    }
    if (!gedaan) {
      stift.fillStyle = KLEUREN[stuk.kleur];
      stuk.vorm.forEach(function (rij, y) { rij.forEach(function (v, x) { if (v) stift.fillRect((stuk.x + x) * CEL + 1, (stuk.y + y) * CEL + 1, CEL - 2, CEL - 2); }); });
    }
    stift.strokeStyle = "#1c2230";
    for (var g = 1; g < RIJ; g++) { stift.beginPath(); stift.moveTo(0, g * CEL); stift.lineTo(KOL * CEL, g * CEL); stift.stroke(); }
    if (ZIJ) {
      stift.fillStyle = "#94a3b8"; stift.font = "14px system-ui, sans-serif";
      stift.fillText("Volgt:", KOL * CEL + 18, 28);
      stift.fillStyle = KLEUREN[volgend.kleur];
      volgend.vorm.forEach(function (rij, y) { rij.forEach(function (v, x) { if (v) stift.fillRect(KOL * CEL + 18 + x * CEL, 42 + y * CEL, CEL - 2, CEL - 2); }); });
      stift.fillStyle = "#94a3b8";
      stift.fillText("Rijen: " + regels, KOL * CEL + 18, 160);
      stift.fillText("Score: " + score, KOL * CEL + 18, 182);
    }
  }

  document.addEventListener("keydown", function (e) {
    if (gedaan) return;
    var k = e.key.toLowerCase();
    if (k === "arrowleft" && !botst(stuk.vorm, stuk.x - 1, stuk.y)) stuk.x--;
    else if (k === "arrowright" && !botst(stuk.vorm, stuk.x + 1, stuk.y)) stuk.x++;
    else if (k === "arrowdown") return stap();
    else if (k === "arrowup") { var d = draai(stuk.vorm); if (!botst(d, stuk.x, stuk.y)) stuk.vorm = d; }
    else if (k === " ") { while (!botst(stuk.vorm, stuk.x, stuk.y + 1)) stuk.y++; vergrendel(); }
    teken();
  });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
