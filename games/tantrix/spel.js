// Tantrix: leg tegels met gekleurde lijnen. Elke tegel heeft zes randen; een
// kleur komt op precies twee randen voor, dus de lijnen lopen van tegel naar
// tegel. Aangrenzende randen moeten dezelfde kleur hebben. Je scoort met de
// langste lijn per kleur en dubbel voor een gesloten lus. Maak een lus van zes
// tegels of meer: dat is winst.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var R0 = 3;
  var DIRS = [[1, 0], [1, -1], [0, -1], [-1, 0], [-1, 1], [0, 1]];
  var KLEUR = ["#e03131", "#2f9e44", "#1c7ed6"];
  var cellen = [], index = {};
  (function bouw() {
    for (var q = -R0; q <= R0; q++) for (var r = -R0; r <= R0; r++) {
      if (Math.abs(q + r) > R0) continue;
      index[q + "," + r] = cellen.length; cellen.push({ q: q, r: r });
    }
  })();
  var MAAT = 40, CX = 260, CY = 240;
  function scherm(c) { return { sx: CX + MAAT * (c.q + c.r / 2), sy: CY + MAAT * 0.866 * c.r }; }
  function buurIn(i, k) { var c = cellen[i]; var s = index[(c.q + DIRS[k][0]) + "," + (c.r + DIRS[k][1])]; return s === undefined ? -1 : s; }
  var MIDDEN = index["0,0"];
  function maakDeck() {
    var basis = [
      [0, 0, 0, 1, 1, 1],           // drie rechte lijnen (tegenover elkaar)
      [0, 1, 1, 0, 2, 2],           // mix van recht en bocht
      [0, 1, 2, 0, 1, 2],           // alle drie als bocht
      [1, 0, 2, 1, 0, 2]
    ];
    var d = [];
    basis.forEach(function (t) { for (var k = 0; k < 3; k++) d.push(t.slice()); });
    for (var i = d.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = d[i]; d[i] = d[j]; d[j] = x; }
    return d;
  }
  function gedraaid(t, r) { var u = []; for (var k = 0; k < 6; k++) u.push(t[(k + r) % 6]); return u; }
  function magPlaatsen(bord, i, t, gelegd) {
    if (bord[i]) return false;
    if (!gelegd) return i === MIDDEN;
    var raak = false;
    for (var k = 0; k < 6; k++) {
      var j = buurIn(i, k);
      if (j < 0 || !bord[j]) continue;
      raak = true;
      if (t[k] !== bord[j][(k + 3) % 6]) return false;   // aangrenzende randen moeten kloppen
    }
    return raak;
  }

  // Bepaal per kleur de langste lijn en de langste lus (in tegels).
  function analyseer(bord) {
    var besteLijn = 0, besteLus = 0;
    for (var kleur = 0; kleur < 3; kleur++) {
      var adj = {};
      function koppel(a, b) { if ((adj[a] = adj[a] || []).indexOf(b) < 0) adj[a].push(b); if ((adj[b] = adj[b] || []).indexOf(a) < 0) adj[b].push(a); }
      cellen.forEach(function (c, i) {
        var t = bord[i]; if (!t) return;
        var ds = [];
        for (var k = 0; k < 6; k++) if (t[k] === kleur) ds.push(k);
        if (ds.length !== 2) return;
        var na = i + ":" + ds[0], nb = i + ":" + ds[1];
        koppel(na, nb);                                     // interne lijn
        [ds[0], ds[1]].forEach(function (d) {
          var j = buurIn(i, d);
          var od = (d + 3) % 6;
          if (j >= 0 && bord[j] && bord[j][od] === kleur) koppel(i + ":" + d, j + ":" + od);
        });
      });
      var gezien = {};
      Object.keys(adj).forEach(function (start) {
        if (gezien[start]) return;
        var comp = [], wacht = [start];
        gezien[start] = 1;
        while (wacht.length) {
          var cur = wacht.pop(); comp.push(cur);
          adj[cur].forEach(function (n) { if (!gezien[n]) { gezien[n] = 1; wacht.push(n); } });
        }
        var tegels = {}; comp.forEach(function (p) { tegels[p.split(":")[0]] = 1; });
        var n = Object.keys(tegels).length;
        var isLus = n >= 1 && comp.every(function (nod) { return adj[nod].length === 2; });
        if (isLus) besteLus = Math.max(besteLus, n); else besteLijn = Math.max(besteLijn, n);
      });
    }
    return { lijn: besteLijn, lus: besteLus, score: besteLijn + 2 * besteLus };
  }

  var bord, deck, rot, klaar, begin, gelegd;
  var doek = document.createElement("canvas"), stift;
  doek.width = 520; doek.height = 480; doek.style.cssText = "touch-action:none;max-width:100%";
  vlak.appendChild(doek); stift = doek.getContext("2d");
  var draai = document.createElement("button"); draai.type = "button"; draai.className = "knopje klein";
  draai.textContent = "Draai tegel"; draai.style.margin = ".3rem"; vlak.appendChild(draai);
  var stop = document.createElement("button"); stop.type = "button"; stop.className = "knopje klein";
  stop.textContent = "Klaar"; stop.style.margin = ".3rem"; vlak.appendChild(stop);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  function nieuw() {
    bord = new Array(cellen.length).fill(null); deck = maakDeck(); rot = 0; klaar = false; begin = Date.now(); gelegd = 0;
    klad.textContent = "Leg tegels met dezelfde kleur aan elkaar. Maak een lus van zes tegels of meer om te winnen.";
    Speelhal.bezig(0); teken();
  }
  function einde(tekst) {
    klaar = true; var a = analyseer(bord);
    Speelhal.klaar({ score: a.score, gewonnen: a.lus >= 6, tijdMs: Date.now() - begin, zetten: gelegd,
      detail: (tekst || "") + " langste lijn " + a.lijn + ", langste lus " + a.lus + " (score " + a.score + ")." });
  }
  function bestaatPlek() {
    if (!deck.length) return false;
    for (var r = 0; r < 6; r++) { var tt = gedraaid(deck[deck.length - 1], r); for (var j = 0; j < cellen.length; j++) if (magPlaatsen(bord, j, tt, gelegd)) return true; }
    return false;
  }
  function klik(i) {
    if (klaar || !deck.length) return;
    var t = gedraaid(deck[deck.length - 1], rot);
    if (!magPlaatsen(bord, i, t, gelegd)) return;
    bord[i] = t; deck.pop(); gelegd++;
    Speelhal.bezig(analyseer(bord).score);
    if (!deck.length || !bestaatPlek()) return einde("Alle tegels gelegd.");
    teken();
  }
  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, doek.width, doek.height);
    cellen.forEach(function (c, i) {
      var p = scherm(c);
      stift.beginPath();
      for (var k = 0; k < 6; k++) { var a = Math.PI / 180 * (60 * k + 30); var px = p.sx + MAAT * 0.5 * Math.cos(a), py = p.sy + MAAT * 0.5 * Math.sin(a); if (k === 0) stift.moveTo(px, py); else stift.lineTo(px, py); }
      stift.closePath(); stift.fillStyle = "#fff"; stift.fill(); stift.lineWidth = 1; stift.strokeStyle = "#dfe3ee"; stift.stroke();
      var t = bord[i];
      if (t) {
        for (var kleur = 0; kleur < 3; kleur++) {
          var ds = []; for (var k2 = 0; k2 < 6; k2++) if (t[k2] === kleur) ds.push(k2);
          if (ds.length !== 2) continue;
          var punten = ds.map(function (d) { var a2 = Math.PI / 180 * (60 * d - 30); return { x: p.sx + MAAT * 0.42 * Math.cos(a2), y: p.sy + MAAT * 0.42 * Math.sin(a2) }; });
          stift.beginPath(); stift.moveTo(punten[0].x, punten[0].y); stift.lineTo(p.sx, p.sy); stift.lineTo(punten[1].x, punten[1].y);
          stift.lineWidth = 5; stift.lineCap = "round"; stift.strokeStyle = KLEUR[kleur]; stift.stroke();
        }
      }
    });
    if (deck.length && !klaar) {
      var t2 = gedraaid(deck[deck.length - 1], rot);
      for (var kleur2 = 0; kleur2 < 3; kleur2++) {
        var ds2 = []; for (var k3 = 0; k3 < 6; k3++) if (t2[k3] === kleur2) ds2.push(k3);
        if (ds2.length !== 2) continue;
        var p2 = ds2.map(function (d) { var a3 = Math.PI / 180 * (60 * d - 30); return { x: 40 + 16 * Math.cos(a3), y: 40 + 16 * Math.sin(a3) }; });
        stift.beginPath(); stift.moveTo(p2[0].x, p2[0].y); stift.lineTo(40, 40); stift.lineTo(p2[1].x, p2[1].y);
        stift.lineWidth = 4; stift.strokeStyle = KLEUR[kleur2]; stift.stroke();
      }
    }
    var a2b = analyseer(bord);
    klad.textContent = "Tegels over: " + deck.length + ". Langste lijn " + a2b.lijn + ", langste lus " + a2b.lus + ".";
  }
  doek.addEventListener("click", function (e) {
    var r = doek.getBoundingClientRect();
    var px = (e.clientX - r.left) * doek.width / r.width, py = (e.clientY - r.top) * doek.height / r.height;
    var beste = -1, bd = 1e9;
    cellen.forEach(function (c, i) { var p = scherm(c), d = Math.abs(p.sx - px) + Math.abs(p.sy - py); if (d < bd) { bd = d; beste = i; } });
    if (bd < MAAT * 0.6) klik(beste);
  });
  draai.addEventListener("click", function () { if (!klaar) { rot = (rot + 1) % 6; teken(); } });
  stop.addEventListener("click", function () { if (!klaar) einde("Zelf gestopt."); });

  window.__regels = { maakDeck: maakDeck, gedraaid: gedraaid, magPlaatsen: magPlaatsen, analyseer: analyseer,
    cellen: cellen, index: index, buurIn: buurIn, MIDDEN: MIDDEN, leeg: function () { return new Array(cellen.length).fill(null); } };
  window.spelOpnieuw = nieuw;
  nieuw();
})();