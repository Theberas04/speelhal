// Vrachtwagen lossen: duw de kratten op de doelvakken.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KAART = [
    "#########",
    "#.......#",
    "#.C...T.#",
    "#..P....#",
    "#.C...T.#",
    "#.......#",
    "#########"
  ];
  var B = KAART[0].length, H = KAART.length, MAAT = 46;
  var muren, kratten, doelen, speler, zetten, klaar, startTijd;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + B + ", " + MAAT + "px)";
  rooster.style.gap = "2px";
  vlak.appendChild(rooster);

  var knoppen = document.createElement("div");
  knoppen.style.cssText = "display:flex;gap:.4rem;margin-top:.6rem";
  vlak.appendChild(knoppen);
  var klad = document.createElement("p"); klad.className = "klad";
  klad.textContent = "Duw alle kratten op een doelvak. Beweeg met de pijlen of de knoppen.";
  vlak.appendChild(klad);

  function maakKnop(tekst, dx, dy) {
    var k = document.createElement("button");
    k.type = "button"; k.className = "knopje klein"; k.textContent = tekst;
    k.addEventListener("click", function () { beweeg(dx, dy); });
    knoppen.appendChild(k);
  }

  function nieuw() {
    muren = {}; kratten = []; doelen = {}; speler = { x: 1, y: 1 };
    for (var y = 0; y < H; y++) for (var x = 0; x < B; x++) {
      var ch = KAART[y].charAt(x);
      if (ch === "#") muren[x + "," + y] = true;
      else if (ch === "C") kratten.push({ x: x, y: y });
      else if (ch === "T") doelen[x + "," + y] = true;
      else if (ch === "P") speler = { x: x, y: y };
    }
    zetten = 0; klaar = false; startTijd = performance.now();
    Speelhal.bezig(0);
    teken();
  }

  function kratOp(x, y) {
    for (var i = 0; i < kratten.length; i++) if (kratten[i].x === x && kratten[i].y === y) return i;
    return -1;
  }

  function beweeg(dx, dy) {
    if (klaar) return;
    var nx = speler.x + dx, ny = speler.y + dy;
    if (muren[nx + "," + ny]) return;
    var k = kratOp(nx, ny);
    if (k >= 0) {
      var kx = nx + dx, ky = ny + dy;
      if (muren[kx + "," + ky] || kratOp(kx, ky) >= 0) return;
      kratten[k].x = kx; kratten[k].y = ky;
    }
    speler.x = nx; speler.y = ny; zetten++;
    Speelhal.bezig(zetten);
    teken();
    var alles = kratten.every(function (kr) { return doelen[kr.x + "," + kr.y]; });
    if (alles) einde();
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({ score: zetten, tijdMs: Math.round(performance.now() - startTijd), zetten: zetten, gewonnen: true, detail: "gelost in " + zetten + " zetten" });
  }

  function teken() {
    rooster.innerHTML = "";
    for (var y = 0; y < H; y++) for (var x = 0; x < B; x++) {
      var vak = document.createElement("div");
      var achter = muren[x + "," + y] ? "#1e293b" : (doelen[x + "," + y] ? "#dcfce7" : "#f1f2f7");
      vak.style.cssText = "width:" + MAAT + "px;height:" + MAAT + "px;border-radius:6px;background:" + achter + ";display:grid;place-items:center";
      if (kratOp(x, y) >= 0) {
        var kr = document.createElement("div");
        var opDoel = doelen[x + "," + y];
        kr.style.cssText = "width:" + (MAAT - 12) + "px;height:" + (MAAT - 12) + "px;border-radius:6px;background:" + (opDoel ? "#0f9d58" : "#b45309");
        vak.appendChild(kr);
      }
      if (speler.x === x && speler.y === y) {
        var sp = document.createElement("div");
        sp.style.cssText = "width:" + (MAAT - 18) + "px;height:" + (MAAT - 18) + "px;border-radius:50%;background:#7c3aed";
        vak.appendChild(sp);
      }
      rooster.appendChild(vak);
    }
  }

  maakKnop("Links", -1, 0);
  maakKnop("Rechts", 1, 0);
  maakKnop("Boven", 0, -1);
  maakKnop("Onder", 0, 1);
  document.addEventListener("keydown", function (e) {
    var k = e.key;
    if (k === "ArrowLeft" || k === "a") beweeg(-1, 0);
    else if (k === "ArrowRight" || k === "d") beweeg(1, 0);
    else if (k === "ArrowUp" || k === "w") beweeg(0, -1);
    else if (k === "ArrowDown" || k === "s") beweeg(0, 1);
  });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
