// Kakuro: vul de vakjes zodat de sommen kloppen; elk cijfer maar één keer per rij.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var OPL = [[0, 0, 0], [0, 3, 4], [0, 5, 6]], RIJ = [[null, null, null], [7, null, null], [11, null, null]], KOL = [[null, 8, 10], [null, null, null], [null, null, null]];
  var waarden, gekozen, klaar, begin;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    waarden = OPL.map(function (r) { return r.map(function () { return 0; }); });
    gekozen = null; klaar = false; begin = performance.now();
    Speelhal.bezig(0);
    teken();
  }
  function tik(x, y) {
    if (klaar || OPL[y][x] === 0) return;
    gekozen = [x, y];
    teken();
  }
  function zetcijfer(n) {
    if (klaar || !gekozen) return;
    waarden[gekozen[1]][gekozen[0]] = n;
    gekozen = null;
    teken();
    controleer();
  }
  function controleer() {
    for (var y = 0; y < OPL.length; y++) for (var x = 0; x < OPL[0].length; x++) {
      if (OPL[y][x] !== 0 && waarden[y][x] !== OPL[y][x]) return;
    }
    klaar = true;
    var ms = Math.round(performance.now() - begin);
    klad.textContent = "Alle sommen kloppen!";
    Speelhal.klaar({ score: Math.round(ms / 1000), tijdMs: ms, gewonnen: true, detail: "opgelost" });
  }
  function teken() {
    rooster.innerHTML = "";
    rooster.style.gridTemplateColumns = "repeat(" + OPL[0].length + ", 62px)";
    for (var y = 0; y < OPL.length; y++) for (var x = 0; x < OPL[0].length; x++) {
      var cel = document.createElement("button");
      cel.type = "button";
      cel.className = "knopje";
      cel.style.cssText = "width:62px;height:62px;border-radius:8px;font:700 1.3rem system-ui;";
      if (OPL[y][x] === 0) {
        cel.style.background = "#3b4252";
        var hint = [];
        if (RIJ[y] && RIJ[y][x]) hint.push("R" + RIJ[y][x]);
        if (KOL[y] && KOL[y][x]) hint.push("K" + KOL[y][x]);
        cel.style.font = "700 .72rem system-ui";
        cel.style.color = "#fff";
        cel.textContent = hint.join(" ");
        cel.disabled = true;
      } else {
        cel.style.background = gekozen && gekozen[0] === x && gekozen[1] === y ? "#dbeafe" : "#fff";
        cel.textContent = waarden[y][x] || "";
      }
      cel.addEventListener("click", function (xx, yy) { return function () { tik(xx, yy); }; }(x, y));
      rooster.appendChild(cel);
    }
    var pad = document.createElement("div");
    pad.style.cssText = "display:flex;gap:6px;margin-top:10px;flex-wrap:wrap;justify-content:center";
    for (var n = 1; n <= 9; n++) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje klein";
      b.style.cssText = "font-weight:700;font-size:1.1rem;min-width:44px;min-height:44px";
      b.textContent = n;
      b.addEventListener("click", function (nn) { return function () { zetcijfer(nn); }; }(n));
      pad.appendChild(b);
    }
    rooster.appendChild(pad);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();