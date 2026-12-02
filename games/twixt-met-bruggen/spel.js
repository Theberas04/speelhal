// Twixt met bruggen: bouw over de gaten heen en verbind jouw zijden.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 12;
  var bord, klaar, begin, zetten;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 40px)";
  rooster.style.gap = "2px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function x(i) { return i % N; }
  function y(i) { return Math.floor(i / N); }
  function ix(a, b) { return (a >= 0 && a < N && b >= 0 && b < N) ? b * N + a : -1; }
  function verbonden(b, i, j) {
    var dx = x(i) - x(j), dy = y(i) - y(j), ax = Math.abs(dx), ay = Math.abs(dy);
    if (!((ax === 2 && ay === 1) || (ax === 1 && ay === 2))) return false;
    var tussen = [];
    if (ax === 2) tussen = [ix(Math.min(x(i), x(j)) + 1, y(i)), ix(Math.min(x(i), x(j)) + 1, y(j))];
    else tussen = [ix(x(i), Math.min(y(i), y(j)) + 1), ix(x(j), Math.min(y(i), y(j)) + 1)];
    return tussen.every(function (t) { return t >= 0 && b[t] === 0; });
  }
  function wint(b, p, vanRand, naarRand) {
    var gezien = [], stapel = [], i;
    for (i = 0; i < b.length; i++) if (b[i] === p && vanRand(i)) { gezien[i] = 1; stapel.push(i); }
    while (stapel.length) {
      var c = stapel.pop();
      if (naarRand(c)) return true;
      for (i = 0; i < b.length; i++) if (b[i] === p && !gezien[i] && verbonden(b, c, i)) { gezien[i] = 1; stapel.push(i); }
    }
    return false;
  }
  function witWint(b) { return wint(b, 1, function (i) { return y(i) === 0; }, function (i) { return y(i) === N - 1; }); }
  function zwartWint(b) { return wint(b, 2, function (i) { return x(i) === 0; }, function (i) { return x(i) === N - 1; }); }

  function nieuw() {
    bord = new Array(N * N).fill(0); klaar = false; begin = Date.now(); zetten = 0;
    klad.textContent = "Jij bent blauw: verbind boven met onder via pinnen en bruggen.";
    Speelhal.bezig(0);
    teken();
  }
  function einde(gewonnen, tekst) {
    klaar = true;
    Speelhal.klaar({ score: gewonnen ? 100 : 0, gewonnen: gewonnen, tijdMs: Date.now() - begin, zetten: zetten, detail: tekst });
  }
  function klik(i) {
    if (klaar || bord[i]) return;
    bord[i] = 1; zetten++; teken();
    if (witWint(bord)) return einde(true, "Je verbond boven met onder!");
    var kies = -1, beste = -1e9;
    for (var j = 0; j < bord.length; j++) if (!bord[j]) {
      bord[j] = 2;
      var score = (zwartWint(bord) ? 1e6 : 0) - (witWint(bord) ? 1e6 : 0) + buurt(bord, j, 2) - buurt(bord, j, 1);
      bord[j] = 0;
      if (score > beste) { beste = score; kies = j; }
    }
    if (kies >= 0) {
      bord[kies] = 2; teken();
      if (zwartWint(bord)) return einde(false, "De computer verbond links met rechts.");
    }
  }
  function buurt(b, i, p) {
    var n = 0;
    for (var j = 0; j < b.length; j++) if (b[j] === p && verbonden(b, i, j)) n++;
    return n;
  }
  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < bord.length; i++) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje";
      knop.style.cssText = "width:40px;height:40px;border-radius:50%;background:" +
        (bord[i] === 1 ? "#2563eb" : bord[i] === 2 ? "#1b1f2a" : "#e7ebf5") + ";border-color:#b9bfd0;";
      (function (index) { knop.addEventListener("click", function () { klik(index); }); })(i);
      rooster.appendChild(knop);
    }
  }

  window.__regels = { N: N, verbonden: verbonden, wint: wint, witWint: witWint, zwartWint: zwartWint, leeg: function () { return new Array(N * N).fill(0); } };
  window.spelOpnieuw = nieuw;
  nieuw();
})();