// Robot programmeren: stuur de robot stap voor stap naar de batterij.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 8, H = 8;
  var robot, doel, muren, zetten, klaar, startTijd;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + B + ", 44px)";
  rooster.style.gap = "3px";
  vlak.appendChild(rooster);

  var knoppen = document.createElement("div");
  knoppen.style.cssText = "display:flex;gap:.4rem;margin-top:.6rem";
  vlak.appendChild(knoppen);
  var klad = document.createElement("p"); klad.className = "klad";
  klad.textContent = "Klik de pijlen om de robot te besturen tot hij bij de batterij is.";
  vlak.appendChild(klad);

  function maakRichting(tekst, dx, dy) {
    var k = document.createElement("button");
    k.type = "button"; k.className = "knopje klein"; k.textContent = tekst;
    k.addEventListener("click", function () { stap(dx, dy); });
    knoppen.appendChild(k);
  }

  function nieuw() {
    robot = { x: 0, y: 0 };
    doel = { x: 7, y: 7 };
    muren = {};
    // een paar muren zodat het geen rechte lijn is
    [[1, 1], [1, 2], [1, 3], [3, 4], [4, 4], [5, 4], [3, 6], [5, 1], [6, 2]].forEach(function (p) { muren[p[0] + "," + p[1]] = true; });
    zetten = 0; klaar = false; startTijd = performance.now();
    Speelhal.bezig(0);
    teken();
  }

  function stap(dx, dy) {
    if (klaar) return;
    var nx = robot.x + dx, ny = robot.y + dy;
    if (nx < 0 || ny < 0 || nx >= B || ny >= H) return;
    if (muren[nx + "," + ny]) return;
    robot.x = nx; robot.y = ny; zetten++;
    Speelhal.bezig(zetten);
    teken();
    if (robot.x === doel.x && robot.y === doel.y) einde();
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({ score: zetten, tijdMs: Math.round(performance.now() - startTijd), zetten: zetten, gewonnen: true, detail: "robot in " + zetten + " stappen bij de batterij" });
  }

  function teken() {
    rooster.innerHTML = "";
    for (var y = 0; y < H; y++) for (var x = 0; x < B; x++) {
      var vak = document.createElement("div");
      vak.style.cssText = "width:44px;height:44px;border-radius:8px;border:1px solid #e6e8f0;display:grid;place-items:center;background:" +
        (muren[x + "," + y] ? "#1e293b" : "#fff") + ";";
      if (x === doel.x && y === doel.y) { vak.style.background = "#dcfce7"; vak.style.borderColor = "#0f9d58"; }
      if (x === robot.x && y === robot.y) {
        var r = document.createElement("div");
        r.style.cssText = "width:22px;height:22px;border-radius:6px;background:#7c3aed";
        vak.appendChild(r);
      }
      rooster.appendChild(vak);
    }
  }

  maakRichting("Links", -1, 0);
  maakRichting("Rechts", 1, 0);
  maakRichting("Boven", 0, -1);
  maakRichting("Onder", 0, 1);
  document.addEventListener("keydown", function (e) {
    var k = e.key;
    if (k === "ArrowLeft" || k === "a") stap(-1, 0);
    else if (k === "ArrowRight" || k === "d") stap(1, 0);
    else if (k === "ArrowUp" || k === "w") stap(0, -1);
    else if (k === "ArrowDown" || k === "s") stap(0, 1);
  });
  window.spelOpnieuw = nieuw;
  nieuw();
})();