// Go op 13x13 met de echte regels: groepen, vrijheden, slaan, de ko-regel
// (je mag niet meteen terugslaan) en het zelfmoordverbod. Puntentelling
// volgens de Chinese regels (gebied = stenen + omsloten lege punten, komi 6,5).
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 13;
  var KOMI = 6.5;
  var doek = document.createElement("canvas");
  var M = 460;
  doek.width = M; doek.height = M;
  doek.style.maxWidth = "100%"; doek.style.touchAction = "none";
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");

  var bord, klaar, beurt, passen, bezig, koPunt;
  var kop = document.createElement("p");
  kop.className = "klad";
  vlak.appendChild(kop);
  var pas = document.createElement("button");
  pas.type = "button"; pas.className = "knopje klein";
  pas.textContent = "Pas";
  pas.style.marginTop = ".4rem";
  vlak.appendChild(pas);

  function rand() { return (M - 40) / (N + 1); }
  function punt(i) { var x = i % N, y = (i / N) | 0; var s = rand(); return { x: 20 + (x + 1) * s, y: 20 + (y + 1) * s }; }
  function buren(i) {
    var x = i % N, y = (i / N) | 0, uit = [];
    if (x > 0) uit.push(i - 1); if (x < N - 1) uit.push(i + 1);
    if (y > 0) uit.push(i - N); if (y < N - 1) uit.push(i + N);
    return uit;
  }
  function groep(b, start) {
    var kleur = b[start]; if (!kleur) return { stenen: [], vrij: [] };
    var gezien = {}, stenen = [], vrij = {}, stapel = [start];
    gezien[start] = 1;
    while (stapel.length) {
      var i = stapel.pop(); stenen.push(i);
      buren(i).forEach(function (n) {
        if (!b[n]) { vrij[n] = 1; }
        else if (b[n] === kleur && !gezien[n]) { gezien[n] = 1; stapel.push(n); }
      });
    }
    return { stenen: stenen, vrij: Object.keys(vrij).map(Number) };
  }
  // Speelt een zet; geeft null terug als de zet onwettig is (bezet, zelfmoord of ko).
  function zet(b, i, c, ko) {
    if (b[i]) return null;
    if (ko && ko === i) return null;                 // ko-regel: verboden direct terug te slaan
    var proef = b.slice();
    proef[i] = c;
    var tegen = c === 1 ? 2 : 1, gevangen = [];
    buren(i).forEach(function (n) {
      if (proef[n] === tegen) {
        var g = groep(proef, n);
        if (g.vrij.length === 0) g.stenen.forEach(function (s) { proef[s] = 0; gevangen.push(s); });
      }
    });
    if (groep(proef, i).vrij.length === 0) return null;   // zelfmoordverbod
    var nieuweKo = 0;
    // Echte ko: precies één steen geslagen en het eigen steentje op i is
    // een losse steen met één vrijheid -> dat punt mag de tegenstander niet terugspelen.
    if (gevangen.length === 1) {
      var eigen = groep(proef, i);
      if (eigen.stenen.length === 1 && eigen.vrij.length === 1) nieuweKo = gevangen[0];
    }
    proef.forEach(function (v, k) { b[k] = v; });
    return { gevangen: gevangen.length, ko: nieuweKo };
  }

  function aiZet() {
    var beste = null, besteScore = -1, ko = koPunt;
    for (var i = 0; i < N * N; i++) {
      if (bord[i] || ko === i) continue;
      var proef = bord.slice();
      var r = zet(proef, i, 2, ko);
      if (!r) continue;
      var score = r.gevangen * 12;
      var g = groep(proef, i);
      score += Math.min(g.vrij.length, 6) * 0.4;
      var x = i % N, y = (i / N) | 0;
      score += (1 - Math.abs(x - (N - 1) / 2) / N) + (1 - Math.abs(y - (N - 1) / 2) / N);
      buren(i).forEach(function (n) { if (bord[n] === 2) score += 1.5; if (bord[n] === 1) score += 0.6; });
      if (score > besteScore) { besteScore = score; beste = i; }
    }
    if (beste === null || besteScore < 2.4) { passen++; koPunt = 0; return; }
    var r = zet(bord, beste, 2, ko); koPunt = r.ko; passen = 0;
  }

  // Chinese puntentelling: stenen + omsloten leeg gebied per kleur.
  function score(b) {
    var zwart = 0, wit = 0, gezien = {};
    for (var i = 0; i < b.length; i++) { if (b[i] === 1) zwart++; else if (b[i] === 2) wit++; }
    for (var j = 0; j < b.length; j++) {
      if (b[j] || gezien[j]) continue;
      var regio = [], rand = {}, stapel = [j];
      gezien[j] = 1;
      while (stapel.length) {
        var k = stapel.pop(); regio.push(k);
        buren(k).forEach(function (n) {
          if (!b[n]) { if (!gezien[n]) { gezien[n] = 1; stapel.push(n); } }
          else rand[b[n]] = 1;
        });
      }
      var heeftZwart = rand[1], heeftWit = rand[2];
      if (heeftZwart && !heeftWit) zwart += regio.length;
      else if (heeftWit && !heeftZwart) wit += regio.length;
    }
    wit += KOMI;
    return { zwart: zwart, wit: wit };
  }

  function teken() {
    ctx.fillStyle = "#e8c47a"; ctx.fillRect(0, 0, M, M);
    var s = rand();
    ctx.strokeStyle = "#7a5a1e"; ctx.lineWidth = 1.5;
    for (var a = 0; a < N; a++) {
      ctx.beginPath(); ctx.moveTo(20 + s, 20 + (a + 1) * s); ctx.lineTo(20 + N * s, 20 + (a + 1) * s); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(20 + (a + 1) * s, 20 + s); ctx.lineTo(20 + (a + 1) * s, 20 + N * s); ctx.stroke();
    }
    for (var i = 0; i < N * N; i++) {
      if (!bord[i]) continue;
      var p = punt(i);
      ctx.beginPath(); ctx.arc(p.x, p.y, s * 0.44, 0, Math.PI * 2);
      ctx.fillStyle = bord[i] === 1 ? "#111" : "#fafafa"; ctx.fill();
      ctx.strokeStyle = "#333"; ctx.lineWidth = 1; ctx.stroke();
    }
    if (koPunt) { var kp = punt(koPunt); ctx.strokeStyle = "#c0272d"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(kp.x, kp.y, s * 0.5, 0, Math.PI * 2); ctx.stroke(); }
    kop.textContent = "Jij bent zwart (Chinese regels, komi 6,5). Zwart: " + aantal(1) + " stenen, wit: " + aantal(2);
  }
  function aantal(c) { var n = 0; for (var i = 0; i < N * N; i++) if (bord[i] === c) n++; return n; }

  function klik(e) {
    if (klaar || beurt !== 1 || bezig) return;
    var r = doek.getBoundingClientRect();
    var mx = (e.clientX - r.left) * M / r.width, my = (e.clientY - r.top) * M / r.height;
    var s = rand(), beste = -1, af = 1e9;
    for (var i = 0; i < N * N; i++) {
      var p = punt(i), d = (p.x - mx) * (p.x - mx) + (p.y - my) * (p.y - my);
      if (d < af) { af = d; beste = i; }
    }
    if (af > s * s * 0.9) return;
    var res = zet(bord, beste, 1, koPunt);
    if (res) { koPunt = res.ko; passen = 0; teken(); volgende(); }
    else if (koPunt === beste) { kop.textContent = "Ko: daar mag je niet meteen terugslaan."; }
  }
  function volgende() {
    beurt = 2; bezig = true;
    kop.textContent = "Wit denkt...";
    setTimeout(function () {
      if (klaar) return;
      aiZet(); teken();
      if (passen >= 2) return stop();
      beurt = 1; bezig = false;
      kop.textContent = "Jouw zet (zwart).";
    }, 200);
  }

  function stop() {
    klaar = true;
    var s = score(bord);
    Speelhal.klaar({ score: Math.round(s.zwart), gewonnen: s.zwart > s.wit,
      detail: "Chinees: zwart " + s.zwart + " -- wit " + s.wit + " (komi 6,5)" });
  }

  pas.addEventListener("click", function () {
    if (klaar || beurt !== 1) return;
    koPunt = 0;
    passen++;
    if (passen >= 2) return stop();
    volgende();
  });
  doek.addEventListener("pointerdown", klik);

  function nieuw() {
    bord = new Array(N * N).fill(0);
    klaar = false; beurt = 1; passen = 0; bezig = false; koPunt = 0;
    Speelhal.bezig(0);
    teken();
    kop.textContent = "Jouw zet (zwart).";
  }

  window.__regels = { N: N, KOMI: KOMI, buren: buren, groep: groep, zet: zet, score: score,
    leeg: function () { return new Array(N * N).fill(0); } };
  window.spelOpnieuw = nieuw;
  nieuw();
})();