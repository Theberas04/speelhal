// KenKen 4x4: vul het rooster met 1 tot 4; elke rij en kolom precies één keer elk cijfer.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 4;
  var OPL = [[1, 2, 3, 4], [3, 4, 1, 2], [2, 1, 4, 3], [4, 3, 2, 1]], HOKKEN = [[[[0, 0], [1, 0]], "3+"], [[[2, 0], [3, 0]], "7+"], [[[0, 1], [0, 2]], "5+"], [[[1, 1], [1, 2]], "5+"], [[[2, 1], [3, 1]], "5+"], [[[2, 2], [2, 3]], "6+"], [[[3, 2], [3, 3]], "5+"], [[[0, 3], [1, 3]], "7+"]];
  var waarden, gekozen, klaar, begin;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 64px)";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Elke rij en kolom heeft 1 tot 4. Tik een vakje en dan een cijfer.";
  vlak.appendChild(klad);

  function hokVan(x, y) {
    for (var i = 0; i < HOKKEN.length; i++) {
      var cellen = HOKKEN[i][0];
      for (var j = 0; j < cellen.length; j++) if (cellen[j][0] === x && cellen[j][1] === y) return HOKKEN[i];
    }
    return null;
  }
  function nieuw() {
    waarden = OPL.map(function (r) { return r.map(function () { return 0; }); });
    gekozen = null; klaar = false; begin = performance.now();
    Speelhal.bezig(0);
    teken();
  }
  function tik(x, y) {
    if (klaar) return;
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
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) if (waarden[y][x] !== OPL[y][x]) return;
    klaar = true;
    var ms = Math.round(performance.now() - begin);
    klad.textContent = "KenKen opgelost!";
    Speelhal.klaar({ score: Math.round(ms / 1000), tijdMs: ms, gewonnen: true, detail: "opgelost" });
  }
  function teken() {
    rooster.innerHTML = "";
    var top = document.createElement("div");
    top.style.cssText = "grid-column:span " + N + ";color:#6b7280;font-size:.82rem;text-align:center";
    top.textContent = HOKKEN.map(function (h) {
      var cel = h[0][0];
      return h[1];
    }).join("  ");
    rooster.appendChild(top);
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      var cel = document.createElement("button");
      cel.type = "button";
      cel.className = "knopje";
      cel.style.cssText = "width:64px;height:64px;border-radius:8px;font:800 1.5rem system-ui;position:relative;";
      var hok = hokVan(x, y);
      cel.style.background = gekozen && gekozen[0] === x && gekozen[1] === y ? "#dbeafe" : "#fff";
      cel.style.borderColor = "#2563eb";
      cel.textContent = waarden[y][x] || "";
      if (hok && hok[0][0][0] === x && hok[0][0][1] === y) {
        var lab = document.createElement("span");
        lab.style.cssText = "position:absolute;top:1px;left:3px;font:700 .6rem system-ui;color:#2563eb";
        lab.textContent = hok[1];
        cel.appendChild(lab);
      }
      cel.addEventListener("click", function (xx, yy) { return function () { tik(xx, yy); }; }(x, y));
      rooster.appendChild(cel);
    }
    var pad = document.createElement("div");
    pad.style.cssText = "display:flex;gap:6px;margin-top:10px;justify-content:center;grid-column:span " + N;
    for (var n = 1; n <= N; n++) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje klein";
      b.style.cssText = "font-weight:700;font-size:1.1rem;min-width:48px;min-height:48px";
      b.textContent = n;
      b.addEventListener("click", function (nn) { return function () { zetcijfer(nn); }; }(n));
      pad.appendChild(b);
    }
    rooster.appendChild(pad);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();