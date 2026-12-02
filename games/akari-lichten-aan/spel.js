// Akari: zet lampen zodat elk leeg vakje verlicht is.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 6;
  var MUREN = [[2, 2], [2, 3], [3, 2], [3, 3]];
  var veld, klaar, begin;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 50px)";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik een leeg vakje aan om er een lamp te zetten. Licht gaat recht tot een muur.";
  vlak.appendChild(klad);

  function isMuur(x, y) {
    for (var i = 0; i < MUREN.length; i++) if (MUREN[i][0] === x && MUREN[i][1] === y) return true;
    return false;
  }
  function nieuw() {
    veld = {}; klaar = false; begin = performance.now();
    Speelhal.bezig(0);
    teken();
  }
  function verlicht() {
    var uit = {};
    var sleutels = Object.keys(veld);
    var muren = 0;
    for (var i = 0; i < sleutels.length; i++) {
      var d = sleutels[i].split(",");
      var x = Number(d[0]), y = Number(d[1]);
      uit[x + "," + y] = true;
      var stappen = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      for (var s = 0; s < stappen.length; s++) {
        var nx = x + stappen[s][0], ny = y + stappen[s][1];
        while (nx >= 0 && ny >= 0 && nx < N && ny < N && !isMuur(nx, ny)) {
          uit[nx + "," + ny] = true;
          nx += stappen[s][0];
          ny += stappen[s][1];
        }
      }
    }
    return uit;
  }
  function alles() {
    var lit = verlicht();
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      if (!isMuur(x, y) && !lit[x + "," + y]) return false;
    }
    return true;
  }
  function tik(x, y) {
    if (klaar || isMuur(x, y)) return;
    var k = x + "," + y;
    if (veld[k]) delete veld[k]; else veld[k] = true;
    teken();
    if (alles()) {
      klaar = true;
      var ms = Math.round(performance.now() - begin);
      klad.textContent = "Alles is verlicht!";
      Speelhal.klaar({ score: Math.round(ms / 1000), tijdMs: ms, gewonnen: true, detail: Object.keys(veld).length + " lampen" });
    }
  }
  function teken() {
    var lit = verlicht();
    rooster.innerHTML = "";
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      var cel = document.createElement("button");
      cel.type = "button";
      cel.className = "knopje";
      var k = x + "," + y;
      cel.style.cssText = "width:50px;height:50px;border-radius:8px;";
      if (isMuur(x, y)) {
        cel.style.background = "#3b4252";
      } else if (veld[k]) {
        cel.style.background = "#fde68a";
      } else {
        cel.style.background = lit[k] ? "#fefcbf" : "#fff";
      }
      if (veld[k]) {
        var lamp = document.createElement("div");
        lamp.style.cssText = "width:22px;height:22px;border-radius:50%;margin:auto;background:#f59e0b";
        cel.appendChild(lamp);
      }
      cel.addEventListener("click", function (xx, yy) { return function () { tik(xx, yy); }; }(x, y));
      rooster.appendChild(cel);
    }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();