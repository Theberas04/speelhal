// // Luciferspuzzel groot: Verplaats twee lucifers.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CFG = {};
  var SEGS = {
    "0": "abcdef", "1": "bc", "2": "abdeg", "3": "abcdg", "4": "bcfg",
    "5": "acdfg", "6": "acdefg", "7": "abc", "8": "abcdefg", "9": "abcdfg"
  };
  var POS = { a: [1, 0, 1, 1], b: [2, 1, 1, 1], c: [2, 3, 1, 1], d: [1, 4, 1, 1], e: [0, 3, 1, 1], f: [0, 1, 1, 1], g: [1, 2, 1, 1] };
  var NORM = { a: [1, 0, 1, 3], b: [2, 0, 1, 3], c: [2, 2, 1, 3], d: [1, 4, 3, 1], e: [0, 2, 1, 3], f: [0, 0, 1, 3], g: [1, 2, 3, 1] };

  var tok, startSegs, startTotal, afgelopen, startTijd, zetten;
  var DW = 30, DH = 54;

  var houder = document.createElement("div");
  houder.style.cssText = "display:flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:center;";
  vlak.appendChild(houder);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Verplaats lucifers (klik aan/uit) zodat de som klopt. Het aantal lucifers blijft gelijk.";
  vlak.appendChild(klad);
  var meld = document.createElement("p");
  meld.className = "klaar-melding";
  vlak.appendChild(meld);

  function segSet(d) { var o = {}; SEGS[d].split("").forEach(function (s) { o[s] = true; }); return o; }
  function decode(segs) {
    var s = Object.keys(segs).filter(function (k) { return segs[k]; }).sort().join("");
    for (var d in SEGS) if (SEGS[d].split("").sort().join("") === s) return d;
    return "?";
  }
  function tel(segs) { var n = 0; for (var k in segs) if (segs[k]) n++; return n; }

  function maakPuzzel() {
    for (var poging = 0; poging < 200; poging++) {
      var op = Math.random() < 0.5 ? "+" : "-";
      var a = 1 + Math.floor(Math.random() * 8), b = 1 + Math.floor(Math.random() * 8);
      if (op === "-" && b > a) { var t = a; a = b; b = t; }
      var c = op === "+" ? a + b : a - b;
      var digits = [String(a), op, String(b), "="];
      String(c).split("").forEach(function (d) { digits.push(d); });
      // eerst waar
      var waar = tokVan(digits);
      if (evalTok(waar) === false) continue;
      var total = waar.reduce(function (s, x) { return s + (x.soort === "cijfer" ? tel(x.segs) : 0); }, 0);
      // verander twee cijfer-tokens naar een andere cijfer met evenveel lucifers
      var pos = [];
      waar.forEach(function (x, i) { if (x.soort === "cijfer") pos.push(i); });
      var gedaan = 0, sj = pos.slice();
      for (var i = sj.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var tt = sj[i]; sj[i] = sj[j]; sj[j] = tt; }
      var gewijzigd = waar.map(function (x) { return { soort: x.soort, ch: x.ch, segs: x.segs ? Object.assign({}, x.segs) : null }; });
      sj.forEach(function (idx) {
        if (gedaan >= 2) return;
        var cur = decode(gewijzigd[idx].segs);
        var n = tel(gewijzigd[idx].segs);
        var opties = [];
        for (var d in SEGS) if (d !== cur && tel(segSet(d)) === n) opties.push(d);
        if (opties.length) { gewijzigd[idx].segs = segSet(opties[Math.floor(Math.random() * opties.length)]); gedaan++; }
      });
      if (gedaan >= 1 && evalTok(gewijzigd) === false) {
        tok = gewijzigd; startSegs = gewijzigd.map(function (x) { return x.segs ? Object.assign({}, x.segs) : null; }); startTotal = total;
        return true;
      }
    }
    // noodoplossing
    tok = tokVan(["6", "+", "4", "=", "4"]);
    startSegs = tok.map(function (x) { return x.segs ? Object.assign({}, x.segs) : null; });
    startTotal = tok.reduce(function (s, x) { return s + (x.soort === "cijfer" ? tel(x.segs) : 0); }, 0);
    return true;
  }
  function tokVan(digits) {
    return digits.map(function (d) {
      if (d === "+" || d === "-") return { soort: "op", ch: d, segs: null };
      if (d === "=") return { soort: "eq", ch: "=", segs: null };
      return { soort: "cijfer", segs: segSet(d) };
    });
  }
  function evalTok(tokens) {
    var stukken = [[]], k = 0;
    tokens.forEach(function (x) { if (x.soort === "eq") { k = 1; stukken.push([]); } else stukken[k].push(x); });
    var links = waarde(stukken[0]), rechts = waarde(stukken[1]);
    if (links === null || rechts === null) return null;
    return links === rechts;
  }
  function waarde(ts) {
    var nummer = "", som = null, teken = 1, eerste = true;
    for (var i = 0; i < ts.length; i++) {
      var x = ts[i];
      if (x.soort === "cijfer") { var d = decode(x.segs); if (d === "?") return null; nummer += d; }
      else {
        if (nummer === "") return null;
        var n = parseInt(nummer, 10);
        if (eerste) { som = n; eerste = false; }
        else som = som + teken * n;
        teken = x.ch === "+" ? 1 : -1;
        nummer = "";
      }
    }
    if (nummer === "") return null;
    var m = parseInt(nummer, 10);
    if (eerste) som = m; else som = som + teken * m;
    return som;
  }

  function teken() {
    houder.innerHTML = "";
    tok.forEach(function (x, i) {
      if (x.soort === "cijfer") {
        var d = document.createElement("div");
        d.style.cssText = "position:relative;width:" + DW + "px;height:" + DH + "px;";
        Object.keys(NORM).forEach(function (s) {
          var n = NORM[s];
          var el = document.createElement("div");
          var aan = x.segs[s];
          el.style.cssText = "position:absolute;background:" + (aan ? "#b45309" : "#e5e7eb") + ";border-radius:3px;cursor:pointer;" +
            "left:" + (n[0] * (DW / 3)) + "px;top:" + (n[1] * (DH / 5)) + "px;width:" + (n[2] * (DW / 3)) + "px;height:" + (n[3] * (DH / 5)) + "px;";
          (function (ss) { el.addEventListener("click", function () { x.segs[ss] = !x.segs[ss]; zetten++; Speelhal.bezig(zetten); teken(); controleer(); }); })(s);
          d.appendChild(el);
        });
        houder.appendChild(d);
      } else {
        var opEl = document.createElement("div");
        opEl.style.cssText = "font-size:2rem;font-weight:700;padding:0 2px;";
        opEl.textContent = x.ch;
        houder.appendChild(opEl);
      }
    });
  }

  function controleer() {
    var total = tok.reduce(function (s, x) { return s + (x.soort === "cijfer" ? tel(x.segs) : 0); }, 0);
    if (total !== startTotal) { meld.textContent = "Het aantal lucifers moet gelijk blijven."; return; }
    if (evalTok(tok) === true) {
      afgelopen = true;
      meld.textContent = "De som klopt!";
      Speelhal.klaar({ score: Math.max(0, 200 - zetten * 4), tijdMs: Date.now() - startTijd, zetten: zetten, gewonnen: true, detail: "luciferspuzzel opgelost" });
    } else {
      meld.textContent = "";
    }
  }

  function nieuw() {
    afgelopen = false; startTijd = Date.now(); zetten = 0; meld.textContent = "";
    maakPuzzel();
    Speelhal.bezig(0); teken();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
