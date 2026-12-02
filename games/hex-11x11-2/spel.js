// Hex: verbind jouw twee zijden voordat de computer zijn zijden verbindt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 11, DIRS = [[1, 0], [1, -1], [0, -1], [-1, 0], [-1, 1], [0, 1]];
  var bord, klaar, begin, zetten, maat = 30;
  var doek = document.createElement("canvas"), stift;
  doek.width = 540; doek.height = 340;
  doek.style.cssText = "touch-action:none;max-width:100%";
  vlak.appendChild(doek);
  stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function ix(q, r) { return (q >= 0 && q < N && r >= 0 && r < N) ? r * N + q : -1; }
  function plek(i) { var q = i % N, r = Math.floor(i / N); return { x: 50 + maat * (q + r / 2), y: 40 + maat * 0.87 * r }; }
  function buren(i) {
    var q = i % N, r = Math.floor(i / N), uit = [];
    DIRS.forEach(function (d) { var s = ix(q + d[0], r + d[1]); if (s >= 0) uit.push(s); });
    return uit;
  }
  function nieuw() {
    bord = new Array(N * N).fill(0); klaar = false; begin = Date.now(); zetten = 0;
    klad.textContent = "Jij bent blauw en verbindt boven met onder. De computer verbindt links met rechts.";
    Speelhal.bezig(0);
    teken();
  }
  function pad(b, p, vanRand, naarRand) {
    var dist = new Array(N * N).fill(-1), q = [], i;
    for (i = 0; i < b.length; i++) if (vanRand(i) && b[i] !== (3 - p)) { dist[i] = (b[i] === p ? 0 : 1); q.push(i); }
    if (!q.length) return 999;
    while (q.length) {
      var c = q.shift();
      if (naarRand(c) && dist[c] < 999) return dist[c];
      buren(c).forEach(function (n) {
        if (b[n] === 3 - p) return;
        var w = b[n] === p ? 0 : 1;
        if (dist[n] < 0 || dist[c] + w < dist[n]) { dist[n] = dist[c] + w; q.push(n); }
      });
    }
    var beste = 999;
    for (i = 0; i < b.length; i++) if (naarRand(i) && dist[i] >= 0) beste = Math.min(beste, dist[i]);
    return beste;
  }
  function verbindt(b, kleur, vanRand, naarRand) {
    var gezien = {}, wacht = [], i;
    for (i = 0; i < b.length; i++) if (b[i] === kleur && vanRand(i)) { gezien[i] = 1; wacht.push(i); }
    while (wacht.length) {
      var c = wacht.shift();
      if (naarRand(c)) return true;
      buren(c).forEach(function (n) { if (b[n] === kleur && !gezien[n]) { gezien[n] = 1; wacht.push(n); } });
    }
    return false;
  }
  window.__verbindt = verbindt;
  function ikKlaar() { return verbindt(bord, 1, function (i) { return Math.floor(i / N) === 0; }, function (i) { return Math.floor(i / N) === N - 1; }); }
  function hijKlaar() { return verbindt(bord, 2, function (i) { return i % N === 0; }, function (i) { return i % N === N - 1; }); }
  function klik(i) {
    if (klaar || bord[i]) return;
    bord[i] = 1; zetten++; teken();
    if (ikKlaar()) return einde(true, "Je verbond boven met onder!");
    var w0 = pad(bord, 1, function (k) { return Math.floor(k / N) === 0; }, function (k) { return Math.floor(k / N) === N - 1; });
    var b0 = pad(bord, 2, function (k) { return k % N === 0; }, function (k) { return k % N === N - 1; });
    var beste = -1e9, kies = -1, geteld = 0;
    for (var j = 0; j < bord.length && geteld < 220; j++) if (!bord[j]) {
      geteld++;
      bord[j] = 2;
      var wb = pad(bord, 1, function (k) { return Math.floor(k / N) === 0; }, function (k) { return Math.floor(k / N) === N - 1; });
      var bb = pad(bord, 2, function (k) { return k % N === 0; }, function (k) { return k % N === N - 1; });
      bord[j] = 0;
      var score = (w0 - wb) * 2 + (b0 - bb) + Math.random() * 0.5;
      if (score > beste) { beste = score; kies = j; }
    }
    if (kies < 0) kies = bord.indexOf(0);
    if (kies >= 0) {
      bord[kies] = 2; teken();
      if (hijKlaar()) return einde(false, "De computer verbond links met rechts.");
    }
  }
  function einde(gewonnen, tekst) {
    klaar = true;
    Speelhal.klaar({ score: gewonnen ? 100 : 0, gewonnen: gewonnen, tijdMs: Date.now() - begin, zetten: zetten, detail: tekst });
  }
  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, doek.width, doek.height);
    for (var i = 0; i < bord.length; i++) {
      var p = plek(i);
      stift.beginPath();
      for (var k = 0; k < 6; k++) {
        var a = Math.PI / 180 * (60 * k - 30);
        var px = p.x + maat * 0.92 * Math.cos(a), py = p.y + maat * 0.92 * Math.sin(a);
        if (k === 0) stift.moveTo(px, py); else stift.lineTo(px, py);
      }
      stift.closePath();
      stift.fillStyle = bord[i] === 1 ? "#2563eb" : bord[i] === 2 ? "#1b1f2a" : "#e7ebf5";
      stift.fill();
      stift.lineWidth = 1.5; stift.strokeStyle = "#b9bfd0"; stift.stroke();
    }
  }
  doek.addEventListener("click", function (e) {
    var r = doek.getBoundingClientRect();
    var px = (e.clientX - r.left) * doek.width / r.width, py = (e.clientY - r.top) * doek.height / r.height;
    var beste = -1, bd = 1e9;
    for (var i = 0; i < bord.length; i++) { var p = plek(i), d = Math.abs(p.x - px) + Math.abs(p.y - py); if (d < bd) { bd = d; beste = i; } }
    if (bd < maat && beste >= 0) klik(beste);
  });
  window.__regels = { N: N, buren: buren, pad: pad, verbindt: verbindt, wint: function (b, kleur) { if (kleur === 1) return verbindt(b, 1, function (i) { return Math.floor(i / N) === 0; }, function (i) { return Math.floor(i / N) === N - 1; }); return verbindt(b, 2, function (i) { return i % N === 0; }, function (i) { return i % N === N - 1; }); }, leeg: function () { return new Array(N * N).fill(0); } };
  window.spelOpnieuw = nieuw;
  nieuw();
})();