// // Arukone groot: Veel getallen verbinden.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CFG = {"B": 10, "H": 10, "cel": 44, "paren": 5};
  var B = CFG.B, H = CFG.H, cel = CFG.cel || 50;
  var paren, nummer, paden, sleep = null, afgelopen, startTijd, zetten;
  var KLEUR = ["#2563eb", "#dc2626", "#0f9d58", "#7c3aed", "#b45309", "#0891b2"];

  var houder = document.createElement("div");
  houder.style.cssText = "display:inline-block;touch-action:none;user-select:none;";
  vlak.appendChild(houder);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Sleep van een cijfer naar hetzelfde cijfer. De lijnen mogen elkaar niet raken.";
  vlak.appendChild(klad);
  var meld = document.createElement("p");
  meld.className = "klaar-melding";
  vlak.appendChild(meld);

  function idx(r, c) { return r * B + c; }
  function rc(i) { return [Math.floor(i / B), i % B]; }
  function buren(i) { var p = rc(i), u = []; [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(function (d) { var r = p[0] + d[0], c = p[1] + d[1]; if (r >= 0 && c >= 0 && r < H && c < B) u.push(idx(r, c)); }); return u; }

  function genereer() {
    nummer = new Array(B * H).fill(0);
    paren = [];
    var used = new Array(B * H).fill(false);
    var doel = CFG.paren || Math.max(2, Math.floor(B * H / 16));
    for (var p = 0; p < doel; p++) {
      var start = -1, probeer = 0;
      while (start < 0 && probeer++ < 200) { var k = Math.floor(Math.random() * B * H); if (!used[k] && !buren(k).some(function (x) { return used[x]; })) start = k; }
      if (start < 0) break;
      var pad = [start]; used[start] = true;
      var lengte = 3 + Math.floor(Math.random() * 4);
      for (var s = 0; s < lengte; s++) {
        var laatste = pad[pad.length - 1];
        var opt = buren(laatste).filter(function (x) { return !used[x] && pad.indexOf(x) < 0 && !buren(x).some(function (y) { return used[y] && pad.indexOf(y) < 0; }); });
        if (!opt.length) break;
        var nx = opt[Math.floor(Math.random() * opt.length)];
        pad.push(nx);
      }
      if (pad.length < 3) { pad.forEach(function (x) { used[x] = false; }); continue; }
      pad.forEach(function (x) { used[x] = true; });
      var num = p + 1;
      nummer[pad[0]] = num; nummer[pad[pad.length - 1]] = num;
      paren.push({ num: num, a: pad[0], b: pad[pad.length - 1] });
    }
  }

  function teken() {
    houder.innerHTML = "";
    var blok = document.createElement("div");
    blok.style.cssText = "display:grid;grid-template-columns:repeat(" + B + "," + cel + "px);border:2px solid #334155;";
    houder.appendChild(blok);
    var vanKleur = {};
    paden.forEach(function (pad, pi) { if (pad) pad.forEach(function (x) { vanKleur[x] = KLEUR[pi % KLEUR.length]; }); });
    for (var i = 0; i < B * H; i++) {
      var vak = document.createElement("div");
      vak.dataset.idx = i;
      var bg = "#fff";
      if (vanKleur[i]) bg = vanKleur[i];
      vak.style.cssText = "box-sizing:border-box;width:" + cel + "px;height:" + cel + "px;border:1px solid #cbd5e1;display:grid;place-items:center;font-weight:700;font-size:" + (cel < 34 ? "0.8rem" : "1.05rem") + ";background:" + bg + ";color:" + (vanKleur[i] ? "#fff" : "#111827") + ";";
      if (nummer[i]) vak.textContent = nummer[i];
      blok.appendChild(vak);
    }
  }

  function celVan(clientX, clientY) {
    var el = document.elementFromPoint(clientX, clientY);
    if (el && el.dataset && el.dataset.idx !== undefined) return parseInt(el.dataset.idx, 10);
    return -1;
  }

  houder.addEventListener("pointerdown", function (e) {
    if (afgelopen) return;
    var k = celVan(e.clientX, e.clientY);
    if (k < 0 || !nummer[k]) return;
    e.preventDefault();
    var pi = paren.findIndex(function (p) { return p.num === nummer[k]; });
    sleep = { pi: pi, pad: [k] };
    teken(); toonSleep();
  });
  document.addEventListener("pointermove", function (e) {
    if (!sleep) return;
    var k = celVan(e.clientX, e.clientY);
    if (k < 0) return;
    var laatste = sleep.pad[sleep.pad.length - 1];
    if (k === laatste) return;
    if (sleep.pad.length >= 2 && k === sleep.pad[sleep.pad.length - 2]) { sleep.pad.pop(); toonSleep(); return; }
    if (buren(laatste).indexOf(k) < 0) return;
    // mag niet door andermans cijfer of pad
    if (nummer[k] && nummer[k] !== sleep.pi + 1) return;
    if (sleep.pad.indexOf(k) >= 0) return;
    for (var i = 0; i < paden.length; i++) if (i !== sleep.pi && paden[i] && paden[i].indexOf(k) >= 0) return;
    sleep.pad.push(k);
    toonSleep();
  });
  document.addEventListener("pointerup", function () {
    if (!sleep) return;
    var p = paren[sleep.pi];
    var laatste = sleep.pad[sleep.pad.length - 1];
    if (sleep.pad.length === 1) { paden[sleep.pi] = null; }
    else if (laatste === (p.a === sleep.pad[0] ? p.b : p.a)) { paden[sleep.pi] = sleep.pad.slice(); zetten++; }
    else { /* onvolledig: niets opslaan */ }
    sleep = null;
    Speelhal.bezig(paden.filter(function (x) { return x; }).length);
    teken(); controleer();
  });
  function toonSleep() {
    // teken de sleep-tussenstand snel
    teken();
    sleep.pad.forEach(function (k) {
      var el = houder.querySelector('[data-idx="' + k + '"]');
      if (el) el.style.background = KLEUR[sleep.pi % KLEUR.length];
    });
  }

  function controleer() {
    var klaar = paren.every(function (p, pi) { return paden[pi] && paden[pi].length > 1; });
    if (!klaar) return;
    afgelopen = true;
    meld.textContent = "Alle paren verbonden!";
    Speelhal.klaar({ score: Math.max(0, paren.length * 40 - Math.round((Date.now() - startTijd) / 1000)), tijdMs: Date.now() - startTijd, zetten: zetten, gewonnen: true, detail: "arukone opgelost" });
  }

  function nieuw() {
    afgelopen = false; startTijd = Date.now(); zetten = 0; meld.textContent = ""; sleep = null;
    for (var poging = 0; poging < 30; poging++) { genereer(); if (paren.length >= 2) break; }
    paden = paren.map(function () { return null; });
    Speelhal.bezig(0);
    teken();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
