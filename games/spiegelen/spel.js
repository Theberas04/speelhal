// Spiegelen: maak het spiegelbeeld af
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KOL = 6, RIJ = 6, HALF = 3;
  var patroon, rechts, klaar, begonnen, startTijd, timer;
  var tabel = document.createElement("div");
  tabel.className = "grid";
  tabel.style.gridTemplateColumns = "repeat(" + KOL + ", 44px)";
  tabel.style.gap = "4px";
  vlak.appendChild(tabel);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    if (timer) clearInterval(timer);
    patroon = [];
    for (var i = 0; i < HALF * RIJ; i++) patroon.push(Math.random() < 0.5);
    rechts = new Array(HALF * RIJ).fill(false);
    klaar = false; begonnen = false; startTijd = 0;
    Speelhal.bezig(0);
    klad.textContent = "Links zie je het voorbeeld. Tik rechts de vakjes zodat het een spiegelbeeld wordt.";
    teken();
  }
  function teken() {
    tabel.innerHTML = "";
    for (var y = 0; y < RIJ; y++) {
      for (var x = 0; x < KOL; x++) {
        var cel = document.createElement("button");
        cel.type = "button";
        cel.className = "knopje";
        var aan;
        if (x < HALF) aan = patroon[y * HALF + x];
        else aan = rechts[y * HALF + (KOL - 1 - x)];
        var vast = x < HALF;
        cel.style.cssText = "width:44px;height:44px;border-radius:6px;padding:0;" +
          "background:" + (aan ? "#2764a8" : "#eef1f9") + ";" + (vast ? "opacity:0.85;" : "");
        if (!vast) (function (idx, el) {
          el.addEventListener("click", function () {
            if (klaar) return;
            if (!begonnen) { begonnen = true; startTijd = Date.now(); }
            rechts[idx] = !rechts[idx];
            teken();
            check();
          });
        })(y * HALF + (KOL - 1 - x), cel);
        tabel.appendChild(cel);
      }
    }
  }
  function goed() {
    var ok = true;
    for (var y = 0; y < RIJ; y++) for (var h = 0; h < HALF; h++) {
      if (patroon[y * HALF + h] !== rechts[y * HALF + h]) ok = false;
    }
    return ok;
  }
  function check() {
    if (goed() && begonnen) einde();
  }
  function einde() {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({ score: 0, tijdMs: Date.now() - startTijd, gewonnen: true,
      detail: "spiegelbeeld klopt" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
