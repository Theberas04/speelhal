// Suguru: vul het rooster met buren die verschillen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 6;
  var PALET = ["#e3f0ff","#ffe9d6","#e6f7e0","#f4e6ff","#fff5cc","#ffe1e6","#d8f5f2","#eee6d8","#e6e9ff","#f0e8ff"];
  var reg, regioLijst, oplossing, invoer, gegeven, gekozen, klaar;
  var grid = document.createElement("div");
  grid.className = "grid";
  grid.style.gridTemplateColumns = "repeat(" + N + ", 48px)";
  grid.style.gap = "3px";
  grid.style.justifyContent = "center";
  vlak.appendChild(grid);
  var cijfervak = document.createElement("p");
  vlak.appendChild(cijfervak);
  var klad = document.createElement("p");
  klad.className = "klein";
  klad.textContent = "Elk gekleurd blok krijgt de getallen 1 tot het aantal vakjes. Buren mogen niet gelijk zijn.";
  vlak.appendChild(klad);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function buren4(i) { var x = i % N, y = Math.floor(i / N), u = []; if (x > 0) u.push(i - 1); if (x < N - 1) u.push(i + 1); if (y > 0) u.push(i - N); if (y < N - 1) u.push(i + N); return u; }

  function maakRegio() {
    reg = new Array(N * N).fill(-1); regioLijst = [];
    var orde = schud(Array.apply(null, { length: N * N }).map(function (_, i) { return i; }));
    orde.forEach(function (start) {
      if (reg[start] >= 0) return;
      var id = regioLijst.length, leden = [start], doel = 2 + Math.floor(Math.random() * 3);
      reg[start] = id;
      while (leden.length < doel) {
        var kans = [];
        leden.forEach(function (c) { buren4(c).forEach(function (b) { if (reg[b] < 0) kans.push(b); }); });
        if (!kans.length) break;
        var k = kans[Math.floor(Math.random() * kans.length)]; reg[k] = id; leden.push(k);
      }
      regioLijst.push(leden);
    });
  }

  function perms(n) {
    if (n === 1) return [[1]];
    var vorige = perms(n - 1), uit = [];
    vorige.forEach(function (p) { for (var i = 0; i <= p.length; i++) { var q = p.slice(); q.splice(i, 0, n); uit.push(q); } });
    return uit;
  }

  function losOp() {
    var w = new Array(N * N).fill(0), stappen = 0;
    function hulp(ri) {
      if (stappen++ > 40000) return false;
      if (ri === regioLijst.length) { oplossing = w.slice(); return true; }
      var leden = regioLijst[ri], ps = perms(leden.length);
      for (var p = 0; p < ps.length; p++) {
        for (var k = 0; k < leden.length; k++) w[leden[k]] = ps[p][k];
        var ok = true;
        for (var k2 = 0; k2 < leden.length && ok; k2++) {
          var c = leden[k2];
          for (var n2 = 0; n2 < buren4(c).length; n2++) { var b = buren4(c)[n2]; if (w[b] && w[b] === w[c]) { ok = false; break; } }
        }
        if (ok && hulp(ri + 1)) return true;
        for (var k3 = 0; k3 < leden.length; k3++) w[leden[k3]] = 0;
      }
      return false;
    }
    return hulp(0);
  }

  function domino() {
    reg = new Array(N * N).fill(-1); regioLijst = []; oplossing = new Array(N * N).fill(0);
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c += 2) {
      var id = regioLijst.length, a = r * N + c, b = a + 1;
      reg[a] = reg[b] = id; regioLijst.push([a, b]);
      oplossing[a] = 1; oplossing[b] = 2;
    }
  }

  function maakPuzzel() {
    for (var poging = 0; poging < 40; poging++) { maakRegio(); if (losOp()) return; }
    domino();
  }

  function nieuw() {
    maakPuzzel();
    invoer = new Array(N * N).fill(0); gegeven = new Array(N * N).fill(false);
    var telling = 0;
    for (var i = 0; i < N * N && telling < 10; i++) if (Math.random() < 0.3) { gegeven[i] = true; invoer[i] = oplossing[i]; telling++; }
    gekozen = -1; klaar = false;
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    grid.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      b.style.cssText = "width:48px;height:48px;padding:0;font-size:1.2rem;font-weight:700;background:" +
        PALET[reg[i] % PALET.length] + (i === gekozen ? ";border:3px solid #2563eb;" : ";") +
        (gegeven[i] ? "color:#111;" : "color:#2563eb;");
      b.textContent = invoer[i] || "";
      (function (idx) { b.addEventListener("click", function () { if (!gegeven[idx]) { gekozen = idx; teken(); } }); })(i);
      grid.appendChild(b);
    }
    cijfervak.innerHTML = "";
    for (var v = 1; v <= N; v++) {
      var nb = document.createElement("button");
      nb.type = "button"; nb.className = "knopje"; nb.textContent = v;
      nb.style.cssText = "width:42px;height:42px;margin:2px;font-size:1.1rem;";
      (function (val) { nb.addEventListener("click", function () {
        if (gekozen >= 0 && !klaar) {
          invoer[gekozen] = val;
          Speelhal.bezig(invoer.filter(function (x) { return x; }).length);
          teken(); proef();
        }
      }); })(v);
      cijfervak.appendChild(nb);
    }
    var w = document.createElement("button");
    w.type = "button"; w.className = "knopje"; w.textContent = "Wissen";
    w.style.cssText = "height:42px;margin:2px;";
    w.addEventListener("click", function () { if (gekozen >= 0) { invoer[gekozen] = 0; teken(); } });
    cijfervak.appendChild(w);
  }

  function proef() {
    if (invoer.indexOf(0) >= 0) return;
    if (invoer.every(function (x, i) { return x === oplossing[i]; })) { klaar = true; Speelhal.klaar({ score: 1000, gewonnen: true, detail: "rooster klopt" }); }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
