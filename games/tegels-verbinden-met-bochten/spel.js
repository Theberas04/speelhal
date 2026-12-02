// Tegels verbinden met bochten: verbind twee gelijke tegels met hoogstens twee bochten.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 8, H = 8, PAREN = 10;
  var KLEUR = ["#2563eb", "#c0272d", "#0f9d58", "#7c3aed", "#b45309", "#0e7490", "#db2777", "#65a30d", "#0891b2", "#a16207"];
  var bord, KEUZE, klaarVlag, begin, rest;
  var klad = document.createElement("p"); klad.className = "klad";
  var rooster = document.createElement("div");
  rooster.style.cssText = "display:grid;gap:3px;margin:0 auto;width:max-content;";
  var knoppen = document.createElement("p"); knoppen.style.cssText = "display:flex;gap:8px;justify-content:center;margin:8px 0;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(rooster); vlak.appendChild(knoppen); vlak.appendChild(melding);

  function idx(r, c) { return r * B + c; }
  function leeg(r, c) { return r >= 0 && c >= 0 && r < H && c < B && bord[idx(r, c)] < 0; }
  function binnen(r, c) { return r >= 0 && c >= 0 && r < H && c < B; }
  function door(r, c) { return leeg(r, c); }

  function recht(a, b) {
    if (a.r === b.r) {
      var van = Math.min(a.c, b.c) + 1, tot = Math.max(a.c, b.c);
      for (var c = van; c < tot; c++) if (!door(a.r, c)) return false;
      return true;
    }
    if (a.c === b.c) {
      var vanr = Math.min(a.r, b.r) + 1, totr = Math.max(a.r, b.r);
      for (var r = vanr; r < totr; r++) if (!door(r, a.c)) return false;
      return true;
    }
    return false;
  }

  function verbonden(a, b) {
    if (recht(a, b)) return true;
    var c1 = { r: a.r, c: b.c }, c2 = { r: b.r, c: a.c };
    if (door(c1.r, c1.c) && recht(a, c1) && recht(c1, b)) return true;
    if (door(c2.r, c2.c) && recht(a, c2) && recht(c2, b)) return true;
    var r, c;
    for (r = 0; r < H; r++) { var p1 = { r: r, c: a.c }, p2 = { r: r, c: b.c }; if (door(r, a.c) && door(r, b.c) && recht(a, p1) && recht(p1, p2) && recht(p2, b)) return true; }
    for (c = 0; c < B; c++) { var q1 = { r: a.r, c: c }, q2 = { r: b.r, c: c }; if (door(a.r, c) && door(b.r, c) && recht(a, q1) && recht(q1, q2) && recht(q2, b)) return true; }
    return false;
  }

  function nieuw() {
    bord = [];
    for (var i = 0; i < B * H; i++) bord.push(-1);
    var cellen = [];
    for (var n = 0; n < B * H; n++) cellen.push(n);
    for (var s = cellen.length - 1; s > 0; s--) { var j = Math.floor(Math.random() * (s + 1)); var t = cellen[s]; cellen[s] = cellen[j]; cellen[j] = t; }
    for (var p = 0; p < PAREN; p++) { bord[cellen[2 * p]] = p; bord[cellen[2 * p + 1]] = p; }
    KEUZE = null; klaarVlag = false; begin = Date.now(); rest = PAREN * 2;
    Speelhal.bezig(0);
    teken();
  }

  function klik(r, c) {
    if (klaarVlag || bord[idx(r, c)] < 0) return;
    if (!KEUZE) { KEUZE = { r: r, c: c }; teken(); return; }
    if (KEUZE.r === r && KEUZE.c === c) { KEUZE = null; teken(); return; }
    var sym = bord[idx(KEUZE.r, KEUZE.c)];
    if (bord[idx(r, c)] === sym && verbonden(KEUZE, { r: r, c: c })) {
      bord[idx(KEUZE.r, KEUZE.c)] = -1; bord[idx(r, c)] = -1; KEUZE = null; rest -= 2;
      Speelhal.bezig((PAREN * 2 - rest) / 2);
      teken();
      if (rest === 0) { klaarVlag = true; Speelhal.klaar({ score: 0, tijdMs: Date.now() - begin, gewonnen: true, detail: "alle tegels verbonden" }); }
      return;
    }
    KEUZE = { r: r, c: c }; teken();
  }

  function schud() {
    if (klaarVlag) return;
    var over = [];
    for (var i = 0; i < bord.length; i++) if (bord[i] >= 0) over.push(bord[i]);
    for (var i2 = over.length - 1; i2 > 0; i2--) { var j = Math.floor(Math.random() * (i2 + 1)); var t = over[i2]; over[i2] = over[j]; over[j] = t; }
    var p = 0;
    for (var n = 0; n < bord.length; n++) if (bord[n] >= 0) bord[n] = over[p++];
    KEUZE = null; teken();
  }

  function teken() {
    rooster.style.gridTemplateColumns = "repeat(" + B + ",44px)";
    rooster.innerHTML = "";
    for (var r = 0; r < H; r++) for (var c = 0; c < B; c++) {
      var sym = bord[idx(r, c)];
      if (sym < 0) { var g = document.createElement("div"); g.style.cssText = "width:44px;height:44px;"; rooster.appendChild(g); continue; }
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      var gekozen = KEUZE && KEUZE.r === r && KEUZE.c === c;
      b.style.cssText = "width:44px;height:44px;border-radius:8px;border:2px solid " + (gekozen ? "#1b1f2a" : KLEUR[sym % KLEUR.length]) + ";background:" + KLEUR[sym % KLEUR.length] + ";";
      (function (rr, cc) { b.addEventListener("click", function () { klik(rr, cc); }); })(r, c);
      rooster.appendChild(b);
    }
    knoppen.innerHTML = "";
    var sv = document.createElement("button");
    sv.type = "button"; sv.className = "knopje klein"; sv.textContent = "Schudden";
    sv.addEventListener("click", schud);
    knoppen.appendChild(sv);
    klad.textContent = "Kies twee tegels van dezelfde kleur; er moet een weg tussen zijn met hoogstens twee bochten.";
    melding.textContent = "Tegels over: " + rest + ".";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
