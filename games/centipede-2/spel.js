// Centipede
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var K = 20, KOL = 24, RIJ = 18;
  var doek = document.createElement("canvas"); doek.width = KOL * K; doek.height = RIJ * K; vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var paddenstoelen, duizendpoot, kogels, speler, score, levens, gedaan, raf = 0, laatste = 0, acc = 0, valMs = 140, dir, dal, niveau;

  function sleutel(c, r) { return r * KOL + c; }

  function nieuw() {
    paddenstoelen = {};
    for (var i = 0; i < 35; i++) paddenstoelen[sleutel(Math.floor(Math.random() * KOL), 2 + Math.floor(Math.random() * (RIJ - 5)))] = 2;
    speler = { c: 12, r: RIJ - 1 };
    score = 0; levens = 3; gedaan = false; niveau = 0; acc = 0;
    kogels = []; vorige = [];
    maakPoot();
    Speelhal.bezig(0); laatste = 0;
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }

  function maakPoot() {
    duizendpoot = [];
    for (var i = 0; i < 8 + niveau * 2; i++) duizendpoot.push({ c: KOL - 1 - i, r: niveau % 3 });
    dir = { c: -1, r: 0 }; dal = 1;
  }

  function loop(ts) {
    if (!laatste) laatste = ts;
    var dt = Math.min(80, ts - laatste); laatste = ts; acc += dt;
    if (!gedaan && acc >= valMs) { acc = 0; stap(); }
    if (!gedaan) kogels.forEach(function (k) { k.y -= 7; });
    if (!gedaan) kogels = kogels.filter(function (k) { return k.y > -10; });
    if (!gedaan) keurKogels();
    teken();
    raf = requestAnimationFrame(loop);
  }

  function stap() {
    var kop = duizendpoot[0];
    if (!kop) return;
    var nc = kop.c + dir.c, nr = kop.r;
    if (nc < 0 || nc >= KOL || paddenstoelen[sleutel(nc, nr)]) {
      dir.c = -dir.c;
      nr = kop.r + dal;
      if (nr < 0 || nr >= RIJ) { dal = -dal; nr = kop.r + dal; }
    } else { kop.c = nc; }
    kop.r = Math.max(0, Math.min(RIJ - 1, nr));
    // lijf volgt de weg van de kop
    voorschuif();
    // botsing met speler
    if (duizendpoot.some(function (s) { return s.c === Math.round(speler.c) && s.r === speler.r; })) verlies();
    if (!duizendpoot.length) { niveau++; for (var i2 = 0; i2 < 8 + niveau * 2; i2++) duizendpoot.push({ c: KOL - 1 - i2, r: niveau % 3 }); dir = { c: -1, r: 0 }; dal = 1; }
    if (niveau >= 3) einde(true);
  }

  var vorige = [];
  function voorschuif() {
    // elk segment neemt de plek van zijn voorganger van de vorige tik over
    var nieuwLijf = [{ c: duizendpoot[0].c, r: duizendpoot[0].r }];
    for (var i = 1; i < duizendpoot.length; i++) {
      var p = vorige[i - 1];
      if (p) nieuwLijf.push({ c: p.c, r: p.r }); else nieuwLijf.push({ c: duizendpoot[i].c, r: duizendpoot[i].r });
    }
    vorige = duizendpoot.map(function (s) { return { c: s.c, r: s.r }; });
    duizendpoot = nieuwLijf;
  }

  function verlies() {
    levens--; Speelhal.bezig(score);
    speler = { c: 12, r: RIJ - 1 };
    if (levens <= 0) einde(false);
  }

  function schiet() {
    if (gedaan) return;
    kogels.push({ x: Math.round(speler.c) * K + K / 2, y: speler.r * K });
  }

  function keurKogels() {
    kogels = kogels.filter(function (k) {
      var cc = Math.floor(k.x / K), rr = Math.floor(k.y / K);
      if (rr < 0 || cc < 0 || cc >= KOL) return k.y > -10;
      if (paddenstoelen[sleutel(cc, rr)]) { paddenstoelen[sleutel(cc, rr)]--; if (paddenstoelen[sleutel(cc, rr)] <= 0) delete paddenstoelen[sleutel(cc, rr)]; return false; }
      for (var i = 0; i < duizendpoot.length; i++) {
        if (duizendpoot[i].c === cc && duizendpoot[i].r === rr) { paddenstoelen[sleutel(cc, rr)] = 2; duizendpoot.splice(i, 1); score += 10; Speelhal.bezig(score); return false; }
      }
      return true;
    });
  }

  function einde(gewonnen) { gedaan = true; Speelhal.klaar({ score: score, gewonnen: gewonnen, detail: "golf " + (niveau + 1) }); }

  function teken() {
    stift.fillStyle = "#0e1117"; stift.fillRect(0, 0, KOL * K, RIJ * K);
    Object.keys(paddenstoelen).forEach(function (k) {
      var c = k % KOL, r = Math.floor(k / KOL);
      stift.fillStyle = "#a16207"; stift.fillRect(c * K + 3, r * K + 3, K - 6, K - 6);
      stift.fillStyle = "#facc15"; stift.fillRect(c * K + 5, r * K + 5, K - 10, 4);
    });
    duizendpoot.forEach(function (s, i) {
      stift.fillStyle = i === 0 ? "#f43f5e" : "#fb923c";
      stift.beginPath(); stift.arc(s.c * K + K / 2, s.r * K + K / 2, K * 0.42, 0, Math.PI * 2); stift.fill();
    });
    stift.fillStyle = "#38bdf8"; stift.fillRect(Math.round(speler.c) * K + 3, speler.r * K + 3, K - 6, K - 6);
    stift.fillStyle = "#fff"; kogels.forEach(function (k) { stift.fillRect(k.x - 2, k.y - 6, 4, 10); });
    stift.fillStyle = "#94a3b8"; stift.font = "13px system-ui, sans-serif";
    stift.fillText("Score " + score + "  Levens " + levens, 8, 16);
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowleft" || k === "a") speler.c = Math.max(0, speler.c - 1);
    else if (k === "arrowright" || k === "d") speler.c = Math.min(KOL - 1, speler.c + 1);
    else if (k === "arrowup" || k === "w") speler.r = Math.max(RIJ - 6, speler.r - 1);
    else if (k === "arrowdown" || k === "s") speler.r = Math.min(RIJ - 1, speler.r + 1);
    else if (k === " ") { e.preventDefault(); schiet(); }
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
