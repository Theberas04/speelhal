// Quoridor met muren: de echte regels. Een muur staat tussen twee vakjes en blokkeert
// het pad; je mag nooit iemands laatste route afsnijden. Je wint door als
// eerste de overkant te bereiken. Je mag ook over de tegenstander springen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 9, MAAT = 46, MARGE = 22;
  var doek = document.createElement("canvas"), stift;
  doek.width = doek.height = MARGE * 2 + N * MAAT;
  doek.style.cssText = "touch-action:none;max-width:100%";
  vlak.appendChild(doek); stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var muurKnop = document.createElement("button"); muurKnop.type = "button"; muurKnop.className = "knopje klein";
  muurKnop.textContent = "Muur (horizontaal)"; muurKnop.style.margin = ".2rem";
  vlak.appendChild(muurKnop);
  var draaiKnop = document.createElement("button"); draaiKnop.type = "button"; draaiKnop.className = "knopje klein";
  draaiKnop.textContent = "Draai"; draaiKnop.style.margin = ".2rem";
  vlak.appendChild(draaiKnop);

  var st, klaar, begin, zetten, beurt, modus = "loop", stand = "h";

  function ix(x, y) { return (x >= 0 && x < N && y >= 0 && y < N) ? y * N + x : -1; }
  function cx(i) { return i % N; } function cy(i) { return (i / N) | 0; }
  function loper(i) { return i % N; }
  function centrum(i) { return { x: MARGE + (i % N) * MAAT + MAAT / 2, y: MARGE + ((i / N) | 0) * MAAT + MAAT / 2 }; }

  // Geblokkeerde randen tussen twee buurvakjes.
  function muurTussenH(st, i, j) { // horizontale stap i<->j (zelfde rij)
    var x = Math.min(cx(i), cx(j)), y = cy(i);
    return st.vMuren.some(function (m) { return m.x === x + 1 && (m.y === y || m.y === y - 1); });
  }
  function muurTussenV(st, i, j) { // verticale stap i<->j (zelfde kolom)
    var x = cx(i), y = Math.min(cy(i), cy(j));
    return st.hMuren.some(function (m) { return m.y === y + 1 && (m.x === x || m.x === x - 1); });
  }

  function buurVak(st, i, dx, dy) {
    var x = cx(i) + dx, y = cy(i) + dy;
    if (x < 0 || x >= N || y < 0 || y >= N) return -1;
    var j = ix(x, y);
    if (dx !== 0 && muurTussenH(st, i, j)) return -1;
    if (dy !== 0 && muurTussenV(st, i, j)) return -1;
    return j;
  }

  // Legale pionzetten vanaf i, inclusief springen over de tegenstander.
  function pionZetten(st, i, tegen) {
    var uit = [], dirs = [[0, -1], [0, 1], [-1, 0], [1, 0]];
    dirs.forEach(function (d) {
      var j = buurVak(st, i, d[0], d[1]);
      if (j < 0) return;
      if (j !== tegen) { uit.push(j); return; }
      var over = buurVak(st, j, d[0], d[1]);
      if (over >= 0) { uit.push(over); return; }
      var lood = d[0] === 0 ? [[1, 0], [-1, 0]] : [[0, 1], [0, -1]];
      lood.forEach(function (p) { var k = buurVak(st, j, p[0], p[1]); if (k >= 0) uit.push(k); });
    });
    return uit;
  }

  function padBestaat(st, van, doel) {
    var gezien = {}, wacht = [van]; gezien[van] = 1;
    while (wacht.length) {
      var c = wacht.shift();
      if (doel(c)) return true;
      [[0, -1], [0, 1], [-1, 0], [1, 0]].forEach(function (d) {
        var j = buurVak(st, c, d[0], d[1]);
        if (j >= 0 && !gezien[j]) { gezien[j] = 1; wacht.push(j); }
      });
    }
    return false;
  }
  function kanBereiken(st, kleur) {
    var van = kleur === 1 ? st.p1 : st.p2;
    var doel = kleur === 1 ? function (i) { return cy(i) === 0; } : function (i) { return cy(i) === N - 1; };
    return padBestaat(st, van, doel);
  }

  function overlap(type, x, y, st) {
    if (type === "h") {
      if (st.hMuren.some(function (m) { return m.y === y && Math.abs(m.x - x) < 2; })) return true;
      if (st.vMuren.some(function (m) { return x <= m.x && m.x <= x + 2 && m.y <= y && y <= m.y + 2; })) return true;
    } else {
      if (st.vMuren.some(function (m) { return m.x === x && Math.abs(m.y - y) < 2; })) return true;
      if (st.hMuren.some(function (m) { return m.x <= x && x <= m.x + 2 && m.y <= y && y <= m.y + 2; })) return true;
    }
    return false;
  }
  function magMuur(st, kleur, type, x, y) {
    if (kleur === 1 && st.muren1 <= 0) return false;
    if (kleur === 2 && st.muren2 <= 0) return false;
    if (type === "h") { if (x < 0 || x > N - 2 || y < 1 || y > N - 1) return false; }
    else { if (x < 1 || x > N - 1 || y < 0 || y > N - 2) return false; }
    if (overlap(type, x, y, st)) return false;
    var proef = { hMuren: st.hMuren.slice(), vMuren: st.vMuren.slice(), p1: st.p1, p2: st.p2 };
    if (type === "h") proef.hMuren.push({ x: x, y: y }); else proef.vMuren.push({ x: x, y: y });
    return kanBereiken(proef, 1) && kanBereiken(proef, 2);   // nooit iemands laatste route afsnijden
  }

  function naZet(gewonnen) {
    teken();
    if (gewonnen) { klaar = true; return; }
    beurt = beurt === 1 ? 2 : 1;
    if (beurt === 2) setTimeout(zwart, 300);
  }
  function einde(gewonnen, tekst) {
    klaar = true;
    Speelhal.klaar({ score: gewonnen ? 100 : 0, gewonnen: gewonnen, tijdMs: Date.now() - begin, zetten: zetten, detail: tekst });
  }

  function speelPion(st, kleur, doel) {
    if (st.p1 === doel || st.p2 === doel) return false;
    if (pionZetten(st, kleur === 1 ? st.p1 : st.p2, kleur === 1 ? st.p2 : st.p1).indexOf(doel) < 0) return false;
    if (kleur === 1) st.p1 = doel; else st.p2 = doel;
    zetten++;
    if (kleur === 1 && cy(doel) === 0) { einde(true, "Je bereikte de overkant!"); return true; }
    if (kleur === 2 && cy(doel) === N - 1) { einde(false, "De computer bereikte de overkant."); return true; }
    return false;
  }

  function zwart() {
    if (klaar || beurt !== 2) return;
    // kies een pionzet die het kortst naar de eindstreep is
    var opties = pionZetten(st, st.p2, st.p1), kies = opties[0], beste = 1e9;
    opties.forEach(function (o) {
      var proef = { hMuren: st.hMuren, vMuren: st.vMuren, p1: st.p1, p2: o };
      var d = 0, gezien = {}, wacht = [o]; gezien[o] = 1;
      while (wacht.length) { var c = wacht.shift(); if (cy(c) === N - 1) { d = 0; break; } }
      // simpele heuristiek: hoe hoger hoe beter
      var h = cy(o) * 10 - Math.abs(cx(o) - cx(st.p1));
      if (h < beste) { beste = h; kies = o; }
    });
    beurt = 2;
    speelPion(st, 2, kies);
    if (!klaar) naZet(false);
  }

  function klik(e) {
    if (klaar || beurt !== 1) return;
    var r = doek.getBoundingClientRect();
    var px = (e.clientX - r.left) * doek.width / r.width, py = (e.clientY - r.top) * doek.height / r.height;
    if (modus === "muur") {
      var gx = Math.round((px - MARGE) / MAAT), gy = Math.round((py - MARGE) / MAAT);
      var type = stand, x, y;
      if (type === "h") { x = Math.round((px - MARGE) / MAAT) - 1; y = gy; }
      else { x = gx; y = Math.round((py - MARGE) / MAAT) - 1; }
      if (magMuur(st, 1, type, x, y)) {
        (type === "h" ? st.hMuren : st.vMuren).push({ x: x, y: y });
        st.muren1--; zetten++;
        modus = "loop"; muurKnop.textContent = "Muur (" + (stand === "h" ? "horizontaal" : "verticaal") + ")";
        naZet(false);
      } else { klad.textContent = "Daar mag geen muur (buiten het bord, overlap, of het zou iemand afsnijden)."; }
      teken(); return;
    }
    var beste = -1, bd = 1e9;
    for (var i = 0; i < N * N; i++) { var c = centrum(i), d = (c.x - px) * (c.x - px) + (c.y - py) * (c.y - py); if (d < bd) { bd = d; beste = i; } }
    if (speelPion(st, 1, beste)) { naZet(false); return; }
    teken();
  }

  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, doek.width, doek.height);
    for (var i = 0; i < N * N; i++) {
      var c = centrum(i);
      stift.fillStyle = cy(i) === 0 ? "#dbe6ff" : cy(i) === N - 1 ? "#f4d9d9" : "#fff";
      stift.fillRect(c.x - MAAT / 2 + 2, c.y - MAAT / 2 + 2, MAAT - 4, MAAT - 4);
      stift.strokeStyle = "#e2e6f0"; stift.lineWidth = 1; stift.strokeRect(c.x - MAAT / 2 + 2, c.y - MAAT / 2 + 2, MAAT - 4, MAAT - 4);
    }
    // muren
    stift.strokeStyle = "#7a5230"; stift.lineWidth = 7; stift.lineCap = "round";
    st.hMuren.forEach(function (m) { stift.beginPath(); stift.moveTo(MARGE + m.x * MAAT, MARGE + m.y * MAAT); stift.lineTo(MARGE + (m.x + 2) * MAAT, MARGE + m.y * MAAT); stift.stroke(); });
    st.vMuren.forEach(function (m) { stift.beginPath(); stift.moveTo(MARGE + m.x * MAAT, MARGE + m.y * MAAT); stift.lineTo(MARGE + m.x * MAAT, MARGE + (m.y + 2) * MAAT); stift.stroke(); });
    function pion(i, kleur) { var c = centrum(i); stift.beginPath(); stift.arc(c.x, c.y, MAAT * 0.3, 0, Math.PI * 2); stift.fillStyle = kleur === 1 ? "#2563eb" : "#c0272d"; stift.fill(); stift.lineWidth = 2; stift.strokeStyle = "#00000033"; stift.stroke(); }
    pion(st.p2, 2); pion(st.p1, 1);
    if (beurt === 1 && modus === "loop") pionZetten(st, st.p1, st.p2).forEach(function (i) { var c = centrum(i); stift.beginPath(); stift.arc(c.x, c.y, MAAT * 0.16, 0, Math.PI * 2); stift.fillStyle = "#2563eb88"; stift.fill(); });
    klad.textContent = "Quoridor met muren -- jij blauw (onder). Muren over: jij " + st.muren1 + ", computer " + st.muren2 + "." + (modus === "muur" ? " Klik een vakje waar de muur moet komen." : " Klik een groen vakje om te lopen.");
  }

  muurKnop.addEventListener("click", function () { modus = modus === "muur" ? "loop" : "muur"; teken(); });
  draaiKnop.addEventListener("click", function () { stand = stand === "h" ? "v" : "h"; muurKnop.textContent = "Muur (" + (stand === "h" ? "horizontaal" : "verticaal") + ")"; });
  doek.addEventListener("click", klik);

  function nieuw() {
    st = { p1: ix(4, N - 1), p2: ix(4, 0), hMuren: [], vMuren: [], muren1: 10, muren2: 10 };
    klaar = false; begin = Date.now(); zetten = 0; beurt = 1; modus = "loop";
    Speelhal.bezig(0); teken();
  }
  window.__regels = { N: N, nieuw: function () { return { p1: ix(4, N - 1), p2: ix(4, 0), hMuren: [], vMuren: [], muren1: 10, muren2: 10 }; },
    ix: ix, cx: cx, cy: cy, pionZetten: pionZetten, padBestaat: padBestaat, kanBereiken: kanBereiken,
    magMuur: magMuur, buurVak: buurVak };
  window.spelOpnieuw = nieuw;
  nieuw();
})();