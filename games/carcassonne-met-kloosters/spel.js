// Carcassonne met kloosters: de tegels moeten op de randen kloppen (weg aan weg,
// stad aan stad, veld aan veld). Je scoort per afgebouwd gebied: een stad die
// gesloten raakt, een weg die doodloopt op zijn uiteinden, en een klooster van 9
// als alle acht tegels eromheen liggen. Jij tegen de computer.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 7, MAAT = 62;
  var KLEUR = { 0: "#7bbf6a", 1: "#d9c48a", 2: "#c98b7a" };
  // tegel = { e: [N,O,Z,W] met 0 veld / 1 weg / 2 stad, stad: bool, klooster: bool }
  var SOORTEN = [
    { e: [0, 0, 0, 0], n: 6 },
    { e: [2, 2, 2, 2], n: 2, stad: true },
    { e: [2, 0, 0, 0], n: 4, stad: true },
    { e: [2, 0, 2, 0], n: 3, stad: true },
    { e: [0, 1, 0, 1], n: 4 },
    { e: [0, 1, 1, 0], n: 3 },
    { e: [1, 1, 1, 1], n: 2 },
    { e: [2, 1, 0, 0], n: 3, stad: true },
    { e: [0, 0, 0, 0], n: 2, klooster: true },
    { e: [2, 1, 2, 0], n: 2, stad: true },
    { e: [2, 2, 0, 0], n: 3, stad: true },
    { e: [0, 1, 0, 0], n: 2 }
  ];
  var doek = document.createElement("canvas"), stift;
  doek.width = doek.height = N * MAAT;
  doek.style.maxWidth = "100%";
  vlak.appendChild(doek); stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  function x(i) { return i % N; } function y(i) { return (i / N) | 0; }
  function buurVak(i, r) { var a = x(i), b = y(i); var kaart = [[0, -1], [1, 0], [0, 1], [-1, 0]][r]; var nx = a + kaart[0], ny = b + kaart[1]; return (nx >= 0 && nx < N && ny >= 0 && ny < N) ? ny * N + nx : -1; }
  function maakDeck() {
    var d = [];
    SOORTEN.forEach(function (s) { for (var k = 0; k < s.n; k++) d.push({ e: s.e.slice(), stad: !!s.stad, klooster: !!s.klooster }); });
    for (var i = d.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = d[i]; d[i] = d[j]; d[j] = t; }
    return d;
  }
  function randenKloppen(bord, i, tegel) {
    for (var r = 0; r < 4; r++) {
      var n = buurVak(i, r);
      if (n >= 0 && bord[n]) { if (tegel.e[r] !== bord[n].e[(r + 2) % 4]) return false; }
    }
    return true;
  }
  function magPlaatsen(bord, i, tegel, gelegd) {
    if (bord[i]) return false;
    if (!gelegd) return i === Math.floor(N * N / 2);
    var raak = false;
    for (var r = 0; r < 4; r++) { var n = buurVak(i, r); if (n >= 0 && bord[n]) raak = true; }
    if (!raak) return false;
    return randenKloppen(bord, i, tegel);
  }
  function bestaatPlek(bord, tegel, gelegd) { for (var i = 0; i < N * N; i++) if (magPlaatsen(bord, i, tegel, gelegd)) return true; return false; }

  // Afgebouwde gebieden tellen. city = soort 2, weg = soort 1.
  function scoorGebied(bord, i, soort, alGeteld) {
    var gezien = {}, wacht = [i], tegels = {}, open = false;
    gezien[i] = 1;
    while (wacht.length) {
      var c = wacht.pop(); tegels[c] = 1;
      for (var r = 0; r < 4; r++) {
        if (bord[c].e[r] !== soort) continue;
        var n = buurVak(c, r);
        if (n < 0 || !bord[n] || bord[n].e[(r + 2) % 4] !== soort) { open = true; continue; }
        if (!gezien[n]) { gezien[n] = 1; wacht.push(n); }
      }
    }
    if (open) return 0;
    var sleutel = "s" + soort + ":" + Object.keys(tegels).sort().join(",");
    if (alGeteld[sleutel]) return 0;
    alGeteld[sleutel] = 1;
    var n2 = Object.keys(tegels).length;
    return soort === 2 ? n2 * 2 + (n2 > 1 ? 2 : 0) : n2;   // stad 2 per tegel + 2 bonus als af, weg 1 per tegel
  }
  function kloosterPunten(bord, i) {
    if (!bord[i].klooster) return 0;
    for (var r = 0; r < 4; r++) { var n = buurVak(i, r); if (n < 0 || !bord[n]) return 0; }
    // ook de diagonalen
    var a = x(i), b = y(i);
    var diag = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
    for (var d = 0; d < 4; d++) { var nx = a + diag[d][0], ny = b + diag[d][1]; if (nx < 0 || nx >= N || ny < 0 || ny >= N || !bord[ny * N + nx]) return 0; }
    return 9;
  }
  function berekenScore(bord, i, alGeteld) {
    var p = 1;
    for (var r = 0; r < 4; r++) {
      var s = bord[i].e[r];
      if (s === 2 || s === 1) p += scoorGebied(bord, i, s, alGeteld);
    }
    p += kloosterPunten(bord, i);
    return p;
  }

  var bord, deck, huidig, score, scoreC, klaar, begin, gelegd, alGeteld, alGeteldC;
  function nieuw() {
    bord = new Array(N * N).fill(null); deck = maakDeck(); huidig = deck.pop();
    score = 0; scoreC = 0; klaar = false; begin = Date.now(); gelegd = 0; alGeteld = {}; alGeteldC = {};
    teken();
  }
  function einde(tekst) {
    klaar = true;
    Speelhal.klaar({ score: score, gewonnen: score > scoreC, tijdMs: Date.now() - begin, zetten: gelegd, detail: tekst });
  }
  function leg(i, wie) {
    bord[i] = huidig; gelegd++;
    var p = berekenScore(bord, i, wie === 1 ? alGeteld : alGeteldC);
    if (wie === 1) score += p; else scoreC += p;
    if (!deck.length) { huidig = null; return; }
    huidig = deck.pop();
  }
  function klik(i) {
    if (klaar || !huidig || !magPlaatsen(bord, i, huidig, gelegd)) return;
    leg(i, 1); teken();
    if (!huidig || !bestaatPlek(bord, huidig, gelegd)) { return einde("Klaar: " + score + " tegen " + scoreC + " in " + gelegd + " tegels."); }
    setTimeout(comp, 260);
  }
  function comp() {
    if (klaar || !huidig) return;
    var kies = -1, beste = -1;
    for (var i = 0; i < N * N; i++) if (magPlaatsen(bord, i, huidig, gelegd)) {
      bord[i] = huidig; var p = berekenScore(bord, i, alGeteldC) + Math.random(); bord[i] = null;
      if (p > beste) { beste = p; kies = i; }
    }
    if (kies < 0) { if (deck.length) { huidig = deck.pop(); comp(); } return; }
    leg(kies, 2); teken();
    if (!huidig || !bestaatPlek(bord, huidig, gelegd)) return einde("Klaar: " + score + " tegen " + scoreC + " in " + gelegd + " tegels.");
  }
  function randenTeken(px, py, e) {
    var dik = 8;
    stift.fillStyle = KLEUR[e[0]]; stift.fillRect(px + 3, py + 1, MAAT - 6, dik);
    stift.fillStyle = KLEUR[e[2]]; stift.fillRect(px + 3, py + MAAT - 1 - dik, MAAT - 6, dik);
    stift.fillStyle = KLEUR[e[3]]; stift.fillRect(px + 1, py + 3, dik, MAAT - 6);
    stift.fillStyle = KLEUR[e[1]]; stift.fillRect(px + MAAT - 1 - dik, py + 3, dik, MAAT - 6);
  }
  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, doek.width, doek.height);
    for (var i = 0; i < N * N; i++) if (bord[i]) {
      var px = x(i) * MAAT, py = y(i) * MAAT;
      stift.fillStyle = "#efe7d2"; stift.fillRect(px + 1, py + 1, MAAT - 2, MAAT - 2);
      randenTeken(px, py, bord[i].e);
      var mpx = px + MAAT / 2, mpy = py + MAAT / 2;
      if (bord[i].stad) { stift.fillStyle = "#c98b7a"; stift.fillRect(px + 14, py + 14, MAAT - 28, MAAT - 28); }
      if (bord[i].klooster) { stift.fillStyle = "#7a5230"; stift.beginPath(); stift.moveTo(mpx, mpy - 12); stift.lineTo(mpx + 12, mpy); stift.lineTo(mpx, mpy + 12); stift.lineTo(mpx - 12, mpy); stift.closePath(); stift.fill(); }
      if (bord[i].e.indexOf(1) >= 0 && bord[i].e.indexOf(2) < 0) { stift.fillStyle = "#d9c48a"; stift.fillRect(mpx - 3, mpy - 3, 6, 6); }
    }
    if (huidig && !klaar) for (var j = 0; j < N * N; j++) if (magPlaatsen(bord, j, huidig, gelegd)) { stift.strokeStyle = "#2563eb"; stift.lineWidth = 3; stift.strokeRect(x(j) * MAAT + 2, y(j) * MAAT + 2, MAAT - 4, MAAT - 4); }
    if (huidig) { var hm = MAAT - 4; stift.fillStyle = "#efe7d2"; stift.fillRect(doek.width - hm - 4, 4, hm, hm); randenTeken(doek.width - hm - 4, 4, huidig.e); }
    klad.textContent = "Jij " + score + " - computer " + scoreC + " (" + gelegd + " tegels). Blauwe vakken passen; de tegel rechtsboven is aan de beurt.";
  }
  doek.addEventListener("click", function (e) {
    var r = doek.getBoundingClientRect();
    var cx = Math.floor((e.clientX - r.left) * doek.width / r.width / MAAT);
    var cy = Math.floor((e.clientY - r.top) * doek.height / r.height / MAAT);
    if (cx >= 0 && cx < N && cy >= 0 && cy < N) klik(cy * N + cx);
  });

  window.__regels = { N: N, SOORTEN: SOORTEN, maakDeck: maakDeck, magPlaatsen: magPlaatsen,
    randenKloppen: randenKloppen, bestaatPlek: bestaatPlek, scoorGebied: scoorGebied, kloosterPunten: kloosterPunten,
    berekenScore: berekenScore, buurVak: buurVak, leeg: function () { return new Array(N * N).fill(null); } };
  window.spelOpnieuw = nieuw;
  nieuw();
})();
