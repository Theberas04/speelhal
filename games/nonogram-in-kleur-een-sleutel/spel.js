// Nonogram in kleur: tik vakjes aan tot de tekening klopt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 8, OPL = [[0, 1, 1, 1, 0, 0, 0, 0], [1, 0, 0, 0, 1, 0, 0, 0], [1, 0, 0, 0, 1, 0, 0, 0], [0, 1, 1, 1, 0, 0, 0, 0], [0, 0, 1, 0, 0, 0, 0, 0], [0, 0, 1, 0, 0, 0, 0, 0], [0, 0, 1, 0, 2, 0, 0, 0], [0, 0, 1, 2, 2, 0, 0, 0]], KLEUREN = {"1": "#d9a400", "2": "#6b7280"};
  var bord, klaar, begin;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "54px repeat(" + N + ", 36px)";
  rooster.style.gap = "2px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function rijHints(y) {
    var uit = [], k = 0, n = 0;
    for (var x = 0; x < N; x++) {
      var v = OPL[y][x];
      if (v === k && v !== 0) { n++; }
      else { if (k !== 0) uit.push([k, n]); k = v; n = v ? 1 : 0; }
    }
    if (k !== 0) uit.push([k, n]);
    return uit;
  }
  function kolHints(x) {
    var uit = [], k = 0, n = 0;
    for (var y = 0; y < N; y++) {
      var v = OPL[y][x];
      if (v === k && v !== 0) { n++; }
      else { if (k !== 0) uit.push([k, n]); k = v; n = v ? 1 : 0; }
    }
    if (k !== 0) uit.push([k, n]);
    return uit;
  }
  function chip(kleur, n) {
    var s = document.createElement("span");
    s.textContent = n;
    s.style.cssText = "display:inline-block;min-width:16px;text-align:center;color:#fff;" +
      "font:700 .8rem system-ui;border-radius:4px;padding:1px 3px;background:" + KLEUREN[kleur];
    return s;
  }

  function nieuw() {
    bord = OPL.map(function (r) { return r.map(function () { return 0; }); });
    klaar = false;
    begin = performance.now();
    Speelhal.bezig(0);
    klad.textContent = "Tik een vakje aan om van kleur te wisselen.";
    teken();
  }

  function goed() {
    var c = 0;
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) if (bord[y][x] === OPL[y][x]) c++;
    return c;
  }
  function tik(x, y) {
    if (klaar) return;
    bord[y][x] = (bord[y][x] + 1) % 3;
    Speelhal.bezig(goed());
    teken();
    if (goed() === N * N) {
      klaar = true;
      var ms = Math.round(performance.now() - begin);
      Speelhal.klaar({ score: Math.round(ms / 1000), tijdMs: ms, gewonnen: true, detail: "de tekening is klaar" });
    }
  }

  function teken() {
    rooster.innerHTML = "";
    var leeg = document.createElement("div");
    rooster.appendChild(leeg);
    for (var x = 0; x < N; x++) {
      var kol = document.createElement("div");
      kol.style.cssText = "display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:2px;min-height:52px";
      kolHints(x).forEach(function (h) { kol.appendChild(chip(h[0], h[1])); });
      rooster.appendChild(kol);
    }
    for (var y = 0; y < N; y++) {
      var rk = document.createElement("div");
      rk.style.cssText = "display:flex;justify-content:flex-end;align-items:center;gap:3px;min-height:36px;padding-right:4px";
      rijHints(y).forEach(function (h) { rk.appendChild(chip(h[0], h[1])); });
      rooster.appendChild(rk);
      for (var x2 = 0; x2 < N; x2++) {
        var cel = document.createElement("button");
        cel.type = "button";
        cel.className = "knopje";
        cel.style.cssText = "width:36px;height:36px;border-radius:5px;background:" +
          (bord[y][x2] === 0 ? "#fff" : KLEUREN[bord[y][x2]]);
        cel.addEventListener("click", function (xx, yy) { return function () { tik(xx, yy); }; }(x2, y));
        rooster.appendChild(cel);
      }
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();