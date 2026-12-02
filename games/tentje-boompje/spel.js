// Tentje-boompje: zet naast elke boom een tentje, zonder dat tentjes elkaar raken.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 5;
  var BOMEN = [[0, 0], [2, 0], [4, 0], [1, 2], [3, 2]], TENTEN = [[0, 1], [2, 1], [4, 1], [1, 3], [3, 3]];
  var veld, klaar, begin;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 56px)";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik een leeg vakje aan om er een tentje te zetten. Elk tentje staat naast één boom.";
  vlak.appendChild(klad);

  function isBoom(x, y) {
    for (var i = 0; i < BOMEN.length; i++) if (BOMEN[i][0] === x && BOMEN[i][1] === y) return true;
    return false;
  }
  function inOpl(x, y) {
    for (var i = 0; i < TENTEN.length; i++) if (TENTEN[i][0] === x && TENTEN[i][1] === y) return true;
    return false;
  }
  function nieuw() {
    veld = {}; klaar = false; begin = performance.now();
    Speelhal.bezig(0);
    teken();
  }
  function tik(x, y) {
    if (klaar || isBoom(x, y)) return;
    var k = x + "," + y;
    if (veld[k]) delete veld[k]; else veld[k] = true;
    klad.textContent = "Tentjes: " + Object.keys(veld).length + " van " + TENTEN.length + ".";
    teken();
    controleer();
  }
  function controleer() {
    var sleutels = Object.keys(veld);
    if (sleutels.length !== TENTEN.length) return;
    for (var i = 0; i < sleutels.length; i++) {
      var d = sleutels[i].split(",");
      if (!inOpl(Number(d[0]), Number(d[1]))) return;
    }
    klaar = true;
    var ms = Math.round(performance.now() - begin);
    klad.textContent = "Alle tentjes staan goed!";
    Speelhal.klaar({ score: Math.round(ms / 1000), tijdMs: ms, gewonnen: true, detail: "alles goed geplaatst" });
  }
  function teken() {
    rooster.innerHTML = "";
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      var cel = document.createElement("button");
      cel.type = "button";
      cel.className = "knopje";
      cel.style.cssText = "width:56px;height:56px;border-radius:8px;background:#f7f8fc;position:relative";
      if (isBoom(x, y)) {
        var boom = document.createElement("div");
        boom.style.cssText = "position:absolute;inset:12px;border-radius:50%;background:#0f9d58";
        cel.appendChild(boom);
      } else if (veld[x + "," + y]) {
        var tent = document.createElement("div");
        tent.style.cssText = "position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);" +
          "width:0;height:0;border-left:14px solid transparent;border-right:14px solid transparent;border-bottom:24px solid #d97706";
        cel.appendChild(tent);
      }
      cel.addEventListener("click", function (xx, yy) { return function () { tik(xx, yy); }; }(x, y));
      rooster.appendChild(cel);
    }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();