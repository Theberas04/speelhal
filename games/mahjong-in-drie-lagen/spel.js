(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var LAGEN = [[0, 5, 0, 3, 0], [1, 4, 0, 1, 1], [2, 3, 0, 0, 2]];
  var TW = 46, TH = 54, OFF = 12;
  var SYM = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  var tegels, sleutel = {}, maxx = 0, maxy = 0, maxz = 0, gekozen = -1, weg = 0, zetten = 0, klaar = false, begintijd = 0;

  var bord = document.createElement("div");
  bord.style.cssText = "position:relative;margin:10px auto 0;";
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(bord);
  vlak.appendChild(klad);

  function sleutelVan(t) { return t.x + "_" + t.y + "_" + t.z; }

  function nieuw() {
    tegels = []; sleutel = {}; maxx = 0; maxy = 0; maxz = 0;
    LAGEN.forEach(function (laag) {
      for (var y = laag[2]; y <= laag[3]; y++) for (var x = laag[0]; x <= laag[1]; x++) {
        var t = { x: x, y: y, z: laag[4], face: "", weg: false };
        tegels.push(t);
        sleutel[sleutelVan(t)] = t;
        if (x > maxx) maxx = x;
        if (y > maxy) maxy = y;
        if (laag[4] > maxz) maxz = laag[4];
      }
    });
    // gezichten: elk paar een eigen letter
    var faces = [];
    var paren = tegels.length / 2;
    for (var i = 0; i < paren; i++) { var f = SYM[i % SYM.length]; faces.push(f); faces.push(f); }
    for (var j = faces.length - 1; j > 0; j--) { var k = Math.floor(Math.random() * (j + 1)); var t2 = faces[j]; faces[j] = faces[k]; faces[k] = t2; }
    tegels.forEach(function (t, idx) { t.face = faces[idx]; t.weg = false; });
    gekozen = -1; weg = 0; zetten = 0; klaar = false; begintijd = Date.now();
    bord.style.width = ((maxx + 1) * TW + maxz * OFF) + "px";
    bord.style.height = ((maxy + 1) * TH + maxz * OFF) + "px";
    Speelhal.bezig(0);
    teken();
  }

  function vrij(t) {
    var boven = sleutel[sleutelVan({ x: t.x, y: t.y, z: t.z + 1 })];
    if (boven && !boven.weg) return false;
    var links = sleutel[sleutelVan({ x: t.x - 1, y: t.y, z: t.z })];
    var rechts = sleutel[sleutelVan({ x: t.x + 1, y: t.y, z: t.z })];
    if (links && !links.weg && rechts && !rechts.weg) return false;
    return true;
  }

  function klik(t) {
    if (klaar || t.weg) return;
    if (gekozen < 0) {
      if (!vrij(t)) return;
      gekozen = tegels.indexOf(t);
      teken();
      return;
    }
    if (gekozen === tegels.indexOf(t)) { gekozen = -1; teken(); return; }
    var a = tegels[gekozen];
    if (a.weg) { gekozen = -1; teken(); return; }
    if (vrij(t) && vrij(a) && a.face === t.face) {
      a.weg = true; t.weg = true; weg += 2; zetten++;
      gekozen = -1;
      Speelhal.bezig(zetten);
      teken();
      if (weg >= tegels.length) return einde(true);
      if (!heeftZet()) return einde(false);
      return;
    }
    gekozen = -1;
    teken();
  }

  function heeftZet() {
    var vrijTegels = tegels.filter(function (t) { return !t.weg && vrij(t); });
    for (var i = 0; i < vrijTegels.length; i++) for (var j = i + 1; j < vrijTegels.length; j++) {
      if (vrijTegels[i].face === vrijTegels[j].face) return true;
    }
    return false;
  }

  function einde(win) {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({
      score: weg, tijdMs: Date.now() - begintijd, zetten: zetten, gewonnen: win,
      detail: win ? "alle tegels weg in " + zetten + " zetten" : "geen zet meer mogelijk"
    });
  }

  function teken() {
    bord.innerHTML = "";
    tegels.forEach(function (t, idx) {
      if (t.weg) return;
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "position:absolute;width:" + (TW - 4) + "px;height:" + (TH - 4) + "px;min-height:0;" +
        "left:" + (t.x * TW + t.z * OFF) + "px;top:" + (t.y * TH + t.z * OFF) + "px;" +
        "z-index:" + (t.z * 100 + t.y * 10 + t.x) + ";font-size:1.2rem;font-weight:700;padding:0;";
      b.textContent = t.face;
      if (idx === gekozen) b.style.background = "#fde9c9";
      b.addEventListener("click", function () { klik(t); });
      bord.appendChild(b);
    });
    klad.textContent = "Tegels weg: " + weg + "/" + tegels.length + ". Tik twee dezelfde vrije tegels.";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
