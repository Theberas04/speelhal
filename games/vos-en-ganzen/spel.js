// Bordspel: vos en ganzen; zet de vos klem voordat hij alle ganzen opeet.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 5;
  var bord, klaar, beurt, gekozen, begin, gegeten;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + B + ", 56px)";
  rooster.style.gap = "4px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  function vak(x, y) { return x >= 0 && y >= 0 && x < B && y < B; }
  function index(x, y) { return y * B + x; }
  var DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];

  function nieuw() {
    bord = new Array(B * B).fill(0);
    for (var x = 0; x < B; x++) { bord[index(x, 0)] = 1; bord[index(x, 1)] = 1; }
    bord[index(2, 4)] = 2;
    klaar = false; beurt = 1; gekozen = -1; begin = Date.now(); gegeten = 0;
    klad.textContent = "Tik een gans en daarna een leeg vak ernaast. Zet de vos klem.";
    Speelhal.bezig(0);
    teken();
  }
  function ganzen() { return bord.filter(function (v) { return v === 1; }).length; }

  function vosZetten() {
    var opties = [], i, x, y;
    for (i = 0; i < B * B; i++) if (bord[i] === 2) { x = i % B; y = Math.floor(i / B); }
    DIRS.forEach(function (d) {
      var nx = x + d[0], ny = y + d[1], jx = x + 2 * d[0], jy = y + 2 * d[1];
      if (vak(nx, ny) && bord[index(nx, ny)] === 0) opties.push({ van: index(x, y), naar: index(nx, ny), eet: false });
      if (vak(jx, jy) && bord[index(nx, ny)] === 1 && bord[index(jx, jy)] === 0) opties.push({ van: index(x, y), naar: index(jx, jy), eet: true });
    });
    return opties;
  }

  function zetVos(opt) {
    bord[opt.naar] = 2; bord[opt.van] = 0;
    if (opt.eet) { bord[(opt.van + opt.naar) / 2] = 0; gegeten++; }
  }

  function spelerKlik(i) {
    if (klaar || beurt !== 1) return;
    if (bord[i] === 1) { gekozen = i; teken(); return; }
    if (gekozen >= 0 && bord[i] === 0) {
      var gx = gekozen % B, gy = Math.floor(gekozen / B), nx = i % B, ny = Math.floor(i / B);
      if (Math.abs(gx - nx) + Math.abs(gy - ny) === 1) {
        bord[i] = 1; bord[gekozen] = 0; gekozen = -1; beurt = 2; teken();
        setTimeout(vosDoe, 350);
        return;
      }
    }
    teken();
  }

  function vosDoe() {
    if (klaar || beurt !== 2) return;
    var opties = vosZetten();
    if (!opties.length) { klaar = true; Speelhal.klaar({ score: 1, gewonnen: true, zetten: gegeten, tijdMs: Date.now() - begin, detail: "De vos zit klem!" }); return; }
    var eet = opties.filter(function (o) { return o.eet; });
    var kies = (eet.length ? eet : opties)[Math.floor(Math.random() * (eet.length ? eet.length : opties.length))];
    zetVos(kies);
    if (gegeten >= 6) { klaar = true; Speelhal.klaar({ score: 0, gewonnen: false, zetten: gegeten, tijdMs: Date.now() - begin, detail: "De vos at te veel ganzen." }); return; }
    beurt = 1; teken();
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < B * B; i++) {
      var kn = document.createElement("button");
      kn.type = "button"; kn.className = "knopje klein";
      kn.style.cssText = "width:56px;height:56px;font:700 1.3rem system-ui;border-radius:10px;";
      if (bord[i] === 1) { kn.textContent = "G"; kn.style.background = "#eef1f9"; kn.style.color = "#2563eb"; if (gekozen === i) kn.style.borderColor = "#0f9d58"; }
      else if (bord[i] === 2) { kn.textContent = "V"; kn.style.background = "#f4d9d9"; kn.style.color = "#c0272d"; }
      else { kn.textContent = ""; kn.style.background = "#fbfcff"; }
      (function (idx) { kn.addEventListener("click", function () { spelerKlik(idx); }); })(i);
      rooster.appendChild(kn);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
