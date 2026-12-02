// Blokus met alle stukken: leg polyomino's en bedek zo veel mogelijk van het bord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 10;
  var VORMEN = [[[0, 0]], [[0, 0], [1, 0]], [[0, 0], [1, 0], [2, 0]], [[0, 0], [1, 0], [0, 1]],
    [[0, 0], [1, 0], [2, 0], [3, 0]], [[0, 0], [1, 0], [2, 0], [2, 1]], [[0, 0], [1, 0], [1, 1], [2, 1]],
    [[0, 0], [0, 1], [1, 1], [1, 0]], [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0]], [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2]]];
  function draai(v) { return v.map(function (c) { return [c[1], -c[0]]; }); }
  function norm(v) {
    var mx = Math.min.apply(null, v.map(function (c) { return c[0]; })), my = Math.min.apply(null, v.map(function (c) { return c[1]; }));
    return v.map(function (c) { return [c[0] - mx, c[1] - my]; }).sort();
  }
  var ORIENT = VORMEN.map(function (v) {
    var cur = v, set = [], gezien = {}, uit = [], i;
    for (i = 0; i < 4; i++) { var o = norm(cur); var k = JSON.stringify(o); if (!gezien[k]) { gezien[k] = 1; uit.push(o); } cur = draai(cur); }
    return uit;
  });
  var bord, vorm, stand, score, klaar, begin, zetten;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 42px)";
  rooster.style.gap = "3px";
  vlak.appendChild(rooster);
  var bediening = document.createElement("p");
  bediening.className = "klad";
  vlak.appendChild(bediening);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    bord = new Array(N * N).fill(0); vorm = 0; stand = 0; score = 0; klaar = false; begin = Date.now(); zetten = 0;
    klad.textContent = "Klik een plek om het stuk te leggen. Bedek zo veel mogelijk vakjes.";
    Speelhal.bezig(0);
    teken();
  }
  function past(i) {
    var x = i % N, y = Math.floor(i / N), cellen = ORIENT[vorm][stand], ok = true;
    cellen.forEach(function (c) { var nx = x + c[0], ny = y + c[1]; if (nx < 0 || nx >= N || ny < 0 || ny >= N || bord[ny * N + nx]) ok = false; });
    return ok;
  }
  function kanNog() {
    for (var v = 0; v < ORIENT.length; v++) for (var s = 0; s < ORIENT[v].length; s++)
      for (var i = 0; i < bord.length; i++) {
        if (bord[i]) continue;
        var x = i % N, y = Math.floor(i / N), ok = true;
        ORIENT[v][s].forEach(function (c) { var nx = x + c[0], ny = y + c[1]; if (nx < 0 || nx >= N || ny < 0 || ny >= N || bord[ny * N + nx]) ok = false; });
        if (ok) return true;
      }
    return false;
  }
  function klik(i) {
    if (klaar || !past(i)) return;
    var x = i % N, y = Math.floor(i / N);
    ORIENT[vorm][stand].forEach(function (c) { bord[(y + c[1]) * N + x + c[0]] = 1; });
    score += ORIENT[vorm][stand].length; zetten++;
    Speelhal.bezig(score); vorm = (vorm + 1) % VORMEN.length; stand = 0;
    teken();
    if (!kanNog()) {
      klaar = true;
      Speelhal.klaar({ score: score, zetten: zetten, gewonnen: true, tijdMs: Date.now() - begin, detail: score + " vakjes bedekt." });
    }
  }
  bediening.innerHTML = "";
  var draaiKnop = document.createElement("button");
  draaiKnop.type = "button"; draaiKnop.className = "knopje klein"; draaiKnop.textContent = "Draai";
  draaiKnop.addEventListener("click", function () { if (!klaar) { stand = (stand + 1) % ORIENT[vorm].length; teken(); } });
  bediening.appendChild(draaiKnop);
  var stukKnop = document.createElement("button");
  stukKnop.type = "button"; stukKnop.className = "knopje klein"; stukKnop.textContent = "Ander stuk";
  stukKnop.addEventListener("click", function () { if (!klaar) { vorm = (vorm + 1) % VORMEN.length; stand = 0; teken(); } });
  bediening.appendChild(stukKnop);

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < bord.length; i++) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje";
      knop.style.cssText = "width:42px;height:42px;border-radius:6px;background:" +
        (bord[i] ? "#2563eb" : past(i) ? "#dbe6ff" : "#eef1f8") + ";border-color:#c9cdda;";
      (function (index) { knop.addEventListener("click", function () { klik(index); }); })(i);
      rooster.appendChild(knop);
    }
    klad.textContent = "Huidig stuk: " + ORIENT[vorm][stand].length + " vakjes. Score " + score + ".";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
