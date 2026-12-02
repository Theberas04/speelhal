// Lucifersom: verplaats één lucifer zodat de som klopt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var DIG = { 0: "abcdef", 1: "bc", 2: "abdeg", 3: "abcdg", 4: "bcfg", 5: "acdfg", 6: "acdefg", 7: "abc", 8: "abcdefg", 9: "abcdfg" };
  var POS = [
    { soort: "cijfer", cijfer: 6, x: 18, w: 46 },
    { soort: "plus", x: 78, w: 40 },
    { soort: "cijfer", cijfer: 4, x: 132, w: 46 },
    { soort: "is", x: 192, w: 40 },
    { soort: "cijfer", cijfer: 4, x: 246, w: 46 }
  ];
  var Y = 14, HH = 62, segs, lit, startLit, zetten, klaar;
  var doek = document.createElement("canvas");
  doek.width = 310; doek.height = 92;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var meld = document.createElement("p"); meld.className = "klad";
  meld.textContent = "Zorg dat de som klopt met precies één verplaatste lucifer.";
  vlak.appendChild(meld);

  function cijferSegs(p) {
    var x = p.x, w = p.w, m = Y + HH / 2;
    return {
      a: [x + 6, Y, w - 12, 6], b: [x + w - 6, Y + 6, 6, HH / 2 - 12],
      c: [x + w - 6, m + 6, 6, HH / 2 - 12], d: [x + 6, Y + HH - 6, w - 12, 6],
      e: [x, m + 6, 6, HH / 2 - 12], f: [x, Y + 6, 6, HH / 2 - 12],
      g: [x + 6, m - 3, w - 12, 6]
    };
  }
  function plusSegs(p) {
    var m = Y + HH / 2;
    return { h: [p.x, m - 3, p.w, 6], v: [p.x + p.w / 2 - 3, Y + 12, 6, HH - 24] };
  }
  function isSegs(p) {
    var m = Y + HH / 2;
    return { u: [p.x, m - 12, p.w, 6], l: [p.x, m + 6, p.w, 6] };
  }
  function alleSegs() {
    var uit = [];
    POS.forEach(function (p, i) {
      var s = p.soort === "cijfer" ? cijferSegs(p) : (p.soort === "plus" ? plusSegs(p) : isSegs(p));
      for (var naam in s) uit.push({ pos: i, naam: naam, r: s[naam] });
    });
    return uit;
  }
  function nieuw() {
    lit = {}; startLit = {};
    POS.forEach(function (p, i) {
      var s = p.soort === "cijfer" ? DIG[p.cijfer] : (p.soort === "plus" ? "hv" : "ul");
      s.split("").forEach(function (n) { lit[i + ":" + n] = true; startLit[i + ":" + n] = true; });
    });
    zetten = 0; klaar = false;
    Speelhal.bezig(0); teken();
  }
  function tel(diff) {
    var n = 0;
    for (var k in diff) n++;
    return n;
  }
  function verschil(a, b) { var u = {}; for (var k in a) if (!b[k]) u[k] = true; return u; }
  function leesLetter(pos) {
    var segs = {};
    for (var k in lit) { var p = k.split(":"); if (+p[0] === pos) segs[p[1]] = true; }
    for (var d in DIG) {
      if (DIG[d].length !== Object.keys(segs).length) continue;
      var goed = true;
      for (var i = 0; i < DIG[d].length; i++) if (!segs[DIG[d][i]]) goed = false;
      if (goed) return d;
    }
    return null;
  }
  function leesOperator(pos) {
    if (lit[pos + ":h"] && lit[pos + ":v"]) return "+";
    if (lit[pos + ":h"] && !lit[pos + ":v"]) return "-";
    return null;
  }
  function klopt() {
    if (!(lit["3:u"] && lit["3:l"]) || lit["3:u"] === undefined) return false;
    var a = leesLetter(0), b = leesLetter(2), c = leesLetter(4), op = leesOperator(1);
    if (a === null || b === null || c === null || op === null) return false;
    var links = op === "+" ? (+a + +b) : (+a - +b);
    return links === +c;
  }
  function controleer() {
    if (klaar) return;
    var uit = tel(verschil(startLit, lit)), aan = tel(verschil(lit, startLit));
    if (uit === 1 && aan === 1 && lit["3:u"] && lit["3:l"] && klopt()) {
      klaar = true; meld.textContent = "De som klopt! (" + zetten + " lucifers verzet)";
      Speelhal.klaar({ score: Math.max(1, 100 - zetten), zetten: zetten, gewonnen: true, detail: zetten + " verzet" });
    }
  }
  function klik(rx, ry) {
    if (klaar) return;
    var segs = alleSegs();
    for (var i = 0; i < segs.length; i++) {
      var r = segs[i].r;
      if (rx >= r[0] && rx <= r[0] + r[2] && ry >= r[1] && ry <= r[1] + r[3]) {
        var k = segs[i].pos + ":" + segs[i].naam;
        lit[k] = !lit[k];
        zetten++; Speelhal.bezig(zetten); teken(); controleer();
        return;
      }
    }
  }
  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, doek.width, doek.height);
    var segs = alleSegs();
    segs.forEach(function (s) {
      var aan = lit[s.pos + ":" + s.naam], r = s.r;
      stift.fillStyle = aan ? "#1b1f2a" : "#e6e8f0";
      var x = r[0], y = r[1], w = r[2], h = r[3];
      if (stift.roundRect) { stift.beginPath(); stift.roundRect(x, y, w, h, 3); stift.fill(); }
      else stift.fillRect(x, y, w, h);
    });
  }
  doek.addEventListener("click", function (e) {
    var r = doek.getBoundingClientRect();
    klik((e.clientX - r.left) * (doek.width / r.width), (e.clientY - r.top) * (doek.height / r.height));
  });
  window.spelOpnieuw = nieuw; nieuw();
})();
