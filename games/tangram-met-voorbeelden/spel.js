// // Tangram met voorbeelden: Honderd figuren om na te leggen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CFG = {"kol": 16, "rij": 12, "unit": 26};
  var U = CFG.unit || 26;      // pixels per rastereenheid
  var KOL = CFG.kol || 16, RIJ = CFG.rij || 12;
  var VORMEN = [
    { naam: "grote driehoek 1", ptn: [[0, 0], [5, 0], [0, 5]], kleur: "#60a5fa" },
    { naam: "grote driehoek 2", ptn: [[0, 0], [5, 0], [0, 5]], kleur: "#f87171" },
    { naam: "middel driehoek", ptn: [[0, 0], [3, 0], [0, 3]], kleur: "#fbbf24" },
    { naam: "kleine driehoek 1", ptn: [[0, 0], [2, 0], [0, 2]], kleur: "#34d399" },
    { naam: "kleine driehoek 2", ptn: [[0, 0], [2, 0], [0, 2]], kleur: "#c084fc" },
    { naam: "vierkant", ptn: [[0, 0], [2, 0], [2, 2], [0, 2]], kleur: "#fb923c" },
    { naam: "parallellogram", ptn: [[0, 0], [2, 0], [3, 2], [1, 2]], kleur: "#22d3ee" }
  ];
  var stukken, afgelopen, startTijd, zetten, sleep = -1, verschuif = null;

  var doek = document.createElement("canvas");
  doek.style.cssText = "touch-action:none;cursor:pointer;";
  vlak.appendChild(doek);
  var bediening = document.createElement("div");
  bediening.style.cssText = "margin-top:10px;text-align:center;display:flex;gap:8px;justify-content:center;";
  vlak.appendChild(bediening);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Sleep elk stuk naar de lichte plek en draai het met de knop of de R-toets.";
  vlak.appendChild(klad);
  var meld = document.createElement("p");
  meld.className = "klaar-melding";
  vlak.appendChild(meld);

  function roteer(p, rot) {
    var a = rot * Math.PI / 180, x = p[0] * Math.cos(a) - p[1] * Math.sin(a), y = p[0] * Math.sin(a) + p[1] * Math.cos(a);
    return [x, y];
  }
  function wereld(stuk, p) { var r = roteer(p, stuk.rot); return [stuk.x * U + r[0] * U, stuk.y * U + r[1] * U]; }
  function cellen(stuk) { return stuk.ptn.map(function (p) { return wereld(stuk, p); }); }

  function genereer() {
    stukken = VORMEN.map(function (v, i) { return { vorm: v, ptn: v.ptn, kleur: v.kleur, x: 0, y: 0, rot: 0, tx: 0, ty: 0, trot: 0 }; });
    var dozen = [];
    var geplaatst = 0;
    for (var i = 0; i < stukken.length; i++) {
      var gelukt = false;
      for (var poging = 0; poging < 300; poging++) {
        var rot = [0, 90, 180, 270][Math.floor(Math.random() * 4)];
        var sx = 1 + Math.floor(Math.random() * (KOL - 6)), sy = 1 + Math.floor(Math.random() * (RIJ - 6));
        var dobbe = begrenzing(stukken[i].ptn, rot);
        if (sx + dobbe[2] > KOL - 1 || sy + dobbe[3] > RIJ - 1) continue;
        var box = [sx + dobbe[0] - 0.3, sy + dobbe[1] - 0.3, sx + dobbe[2] + 0.3, sy + dobbe[3] + 0.3];
        if (dozen.some(function (b) { return !(box[2] < b[0] || box[0] > b[2] || box[3] < b[1] || box[1] > b[3]); })) continue;
        stukken[i].tx = sx; stukken[i].ty = sy; stukken[i].trot = rot;
        dozen.push(box); gelukt = true; geplaatst++;
        break;
      }
      if (!gelukt) { stukken[i].tx = 1 + i; stukken[i].ty = 1; stukken[i].trot = 0; }
    }
    // start onderaan, door elkaar
    for (i = 0; i < stukken.length; i++) {
      stukken[i].x = 0.5 + i * 2; stukken[i].y = RIJ - 3; stukken[i].rot = [0, 90, 180, 270][Math.floor(Math.random() * 4)];
    }
  }
  function begrenzing(ptn, rot) {
    var xs = [], ys = [];
    ptn.forEach(function (p) { var r = roteer(p, rot); xs.push(r[0]); ys.push(r[1]); });
    return [Math.min.apply(null, xs), Math.min.apply(null, ys), Math.max.apply(null, xs), Math.max.apply(null, ys)];
  }

  function teken() {
    var dpr = window.devicePixelRatio || 1;
    doek.width = KOL * U * dpr; doek.height = RIJ * U * dpr;
    doek.style.width = KOL * U + "px"; doek.style.height = RIJ * U + "px";
    var ctx = doek.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, KOL * U, RIJ * U);
    ctx.fillStyle = "#f8fafc"; ctx.fillRect(0, 0, KOL * U, RIJ * U);
    // doelen
    stukken.forEach(function (s) {
      ctx.beginPath();
      s.ptn.forEach(function (p, i) { var w = wereld({ x: s.tx, y: s.ty, rot: s.trot }, p); if (i === 0) ctx.moveTo(w[0], w[1]); else ctx.lineTo(w[0], w[1]); });
      ctx.closePath();
      ctx.fillStyle = "rgba(37,99,235,0.10)"; ctx.fill();
      ctx.strokeStyle = "rgba(37,99,235,0.5)"; ctx.setLineDash([4, 3]); ctx.lineWidth = 1; ctx.stroke(); ctx.setLineDash([]);
    });
    // stukken
    stukken.forEach(function (s, i) {
      var cel = cellen(s);
      ctx.beginPath();
      cel.forEach(function (w, k) { if (k === 0) ctx.moveTo(w[0], w[1]); else ctx.lineTo(w[0], w[1]); });
      ctx.closePath();
      ctx.fillStyle = s.kleur; ctx.fill();
      ctx.strokeStyle = sleep === i ? "#111827" : "#334155"; ctx.lineWidth = sleep === i ? 3 : 1.5; ctx.stroke();
    });
    bediening.innerHTML = "";
    var draai = document.createElement("button");
    draai.type = "button"; draai.className = "knopje klein"; draai.style.cssText = "min-height:42px;padding:.5rem 1rem;";
    draai.textContent = "Draai het gekozen stuk";
    draai.addEventListener("click", function () { if (sleep >= 0) { stukken[sleep].rot = (stukken[sleep].rot + 90) % 360; zetten++; Speelhal.bezig(zetten); teken(); controleer(); } });
    bediening.appendChild(draai);
  }

  function puntInPoly(x, y, poly) {
    var bin = false;
    for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      if (((poly[i][1] > y) !== (poly[j][1] > y)) && (x < (poly[j][0] - poly[i][0]) * (y - poly[i][1]) / (poly[j][1] - poly[i][1]) + poly[i][0])) bin = !bin;
    }
    return bin;
  }
  function kies(px, py) {
    for (var i = stukken.length - 1; i >= 0; i--) if (puntInPoly(px, py, cellen(stukken[i]))) return i;
    return -1;
  }
  function posVan(e) {
    var box = doek.getBoundingClientRect();
    return [(e.clientX - box.left) * KOL * U / box.width, (e.clientY - box.top) * RIJ * U / box.height];
  }
  doek.addEventListener("pointerdown", function (e) {
    if (afgelopen) return;
    var p = posVan(e);
    sleep = kies(p[0], p[1]);
    if (sleep >= 0) {
      e.preventDefault();
      var s = stukken[sleep];
      verschuif = [p[0] / U - s.x, p[1] / U - s.y];
      stukken.push(stukken.splice(sleep, 1)[0]); sleep = stukken.length - 1;
      teken();
    }
  });
  document.addEventListener("pointermove", function (e) {
    if (sleep < 0 || !verschuif) return;
    var p = posVan(e);
    var s = stukken[sleep];
    s.x = Math.max(0, Math.min(KOL - 1, p[0] / U - verschuif[0]));
    s.y = Math.max(0, Math.min(RIJ - 1, p[1] / U - verschuif[1]));
    teken();
  });
  document.addEventListener("pointerup", function () {
    if (sleep >= 0 && verschuif) { zetten++; Speelhal.bezig(zetten); controleer(); }
    verschuif = null;
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "r" || e.key === "R") { if (sleep >= 0) { stukken[sleep].rot = (stukken[sleep].rot + 90) % 360; zetten++; Speelhal.bezig(zetten); teken(); controleer(); } }
  });

  function controleer() {
    var goed = stukken.every(function (s) { return Math.abs(s.x - s.tx) < 0.7 && Math.abs(s.y - s.ty) < 0.7 && ((s.rot - s.trot) % 360 === 0); });
    if (goed) {
      afgelopen = true;
      meld.textContent = "Alle stukken liggen goed!";
      Speelhal.klaar({ score: Math.max(0, 500 - zetten * 5), tijdMs: Date.now() - startTijd, zetten: zetten, gewonnen: true, detail: "tangram nagemaakt" });
    }
  }

  function nieuw() {
    afgelopen = false; startTijd = Date.now(); zetten = 0; sleep = -1; verschuif = null; meld.textContent = "";
    for (var poging = 0; poging < 30; poging++) { genereer(); if (stukken.every(function (s) { return s.tx < KOL - 1; })) break; }
    Speelhal.bezig(0); teken();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
