// Vloeistofpuzzel groot: schenk tot elke buis één kleur heeft. Vijf kleuren, zes buizen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KAP = 4, AANTAL = 6;
  var KLEUR = { A: "#e2504a", B: "#2fa05a", C: "#2f6ee0", D: "#e0b13b", E: "#7c3aed" };
  var LETTERS = ["A", "B", "C", "D", "E"];
  var buizen, keuze, zetten, klaar;
  var sch = document.createElement("div");
  sch.style.cssText = "display:flex;gap:14px;align-items:flex-end;justify-content:center";
  vlak.appendChild(sch);
  var meld = document.createElement("p"); meld.className = "klad";
  meld.textContent = "Klik een buis, dan een tweede om te schenken.";
  vlak.appendChild(meld);

  function codeer(b) { return b.map(function (t) { return t.join(""); }).join("|"); }

  function oplosbaar() {
    var start = buizen.map(function (t) { return t.slice(); });
    var gezien = {};
    gezien[codeer(start)] = true;
    var rij = [start], stappen = 0;
    while (rij.length && stappen++ < 60000) {
      var s = rij.shift();
      var goed = s.every(function (t) { return t.length === 0 || (t.length === KAP && t.every(function (c) { return c === t[0]; })); });
      if (goed) return true;
      for (var i = 0; i < AANTAL; i++) {
        if (!s[i].length) continue;
        var top = s[i][s[i].length - 1];
        for (var j = 0; j < AANTAL; j++) {
          if (i === j) continue;
          if (s[j].length >= KAP) continue;
          if (s[j].length && s[j][s[j].length - 1] !== top) continue;
          var ns = s.map(function (t) { return t.slice(); });
          var n = 0, k = ns[i].length - 1;
          while (k >= 0 && ns[i][k] === top) { n++; k--; }
          n = Math.min(n, KAP - ns[j].length);
          for (var a = 0; a < n; a++) { ns[i].pop(); ns[j].push(top); }
          var key = codeer(ns);
          if (!gezien[key]) { gezien[key] = true; rij.push(ns); }
        }
      }
    }
    return false;
  }

  function verdeel() {
    var los = [];
    LETTERS.forEach(function (l) { for (var i = 0; i < KAP; i++) los.push(l); });
    los.sort(function () { return Math.random() - 0.5; });
    var uit = [];
    for (var t = 0; t < AANTAL - 1; t++) uit.push(los.slice(t * KAP, t * KAP + KAP));
    uit.push([]);
    return uit;
  }

  function nieuw() {
    var poging = 0;
    do {
      buizen = verdeel();
      poging++;
    } while (!oplosbaar() && poging < 30);
    keuze = -1; zetten = 0; klaar = false;
    meld.textContent = "Klik een buis, dan een tweede om te schenken.";
    Speelhal.bezig(0);
    teken();
  }

  function schenk(i, j) {
    if (!buizen[i].length) return false;
    var top = buizen[i][buizen[i].length - 1];
    if (buizen[j].length >= KAP) return false;
    if (buizen[j].length && buizen[j][buizen[j].length - 1] !== top) return false;
    var n = 0, k = buizen[i].length - 1;
    while (k >= 0 && buizen[i][k] === top) { n++; k--; }
    n = Math.min(n, KAP - buizen[j].length);
    for (var a = 0; a < n; a++) { buizen[i].pop(); buizen[j].push(top); }
    return true;
  }

  function klik(i) {
    if (klaar) return;
    if (keuze === -1) { if (buizen[i].length) keuze = i; }
    else if (keuze === i) keuze = -1;
    else { if (schenk(keuze, i)) { zetten++; Speelhal.bezig(zetten); } keuze = -1; }
    teken();
    klaarheid();
  }

  function klaarheid() {
    for (var i = 0; i < buizen.length; i++) {
      var t = buizen[i];
      if (!t.length) continue;
      for (var j = 1; j < t.length; j++) if (t[j] !== t[0]) return;
    }
    klaar = true;
    meld.textContent = "Alle kleuren zijn gescheiden! (" + zetten + " schenkingen)";
    Speelhal.klaar({ score: Math.max(1, 200 - zetten), zetten: zetten, gewonnen: true, detail: zetten + " schenkingen" });
  }

  function teken() {
    sch.innerHTML = "";
    buizen.forEach(function (t, i) {
      var buis = document.createElement("div");
      buis.style.cssText = "width:52px;height:" + (KAP * 32) + "px;border:3px solid #1b1f2a;border-top:none;border-radius:0 0 12px 12px;display:flex;flex-direction:column-reverse;overflow:hidden;cursor:pointer;background:#f7f8fc" +
        (keuze === i ? ";box-shadow:0 0 0 3px #fde68a" : "");
      t.forEach(function (kleur) {
        var seg = document.createElement("div");
        seg.style.cssText = "height:29px;background:" + KLEUR[kleur];
        buis.appendChild(seg);
      });
      buis.addEventListener("click", function () { klik(i); });
      sch.appendChild(buis);
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();