// Sokoban: duw elke kist op een stipje.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KAART = ["######", "#    #", "# .$ #", "#  $ #", "#  p.#", "######"];
  var B = 6, H = 6;
  var muren, doelen, dozen, speler, zetten, klaar;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + B + ", 54px)";
  rooster.style.gap = "3px";
  vlak.appendChild(rooster);
  var meld = document.createElement("p"); meld.className = "klad"; vlak.appendChild(meld);

  function laad() {
    muren = {}; doelen = {}; dozen = {}; zetten = 0; klaar = false;
    for (var y = 0; y < H; y++) for (var x = 0; x < B; x++) {
      var c = KAART[y][x], k = x + "," + y;
      if (c === "#") muren[k] = true;
      if (c === "." || c === "*" || c === "+") doelen[k] = true;
      if (c === "$" || c === "*") dozen[k] = true;
      if (c === "p" || c === "+") speler = { x: x, y: y };
    }
  }
  function nieuw() { laad(); meld.textContent = "Duw elke kist op een stipje."; Speelhal.bezig(0); teken(); }
  function stap(dx, dy) {
    if (klaar) return;
    var nx = speler.x + dx, ny = speler.y + dy, k = nx + "," + ny;
    if (muren[k] || nx < 0 || ny < 0 || nx >= B || ny >= H) return;
    if (dozen[k]) {
      var bx = nx + dx, by = ny + dy, bk = bx + "," + by;
      if (muren[bk] || dozen[bk]) return;
      delete dozen[k]; dozen[bk] = true;
    }
    speler = { x: nx, y: ny }; zetten++; Speelhal.bezig(zetten); teken(); controleer();
  }
  function controleer() {
    for (var k in dozen) if (!doelen[k]) return;
    klaar = true; meld.textContent = "Alle kisten staan goed!";
    Speelhal.klaar({ score: Math.max(1, 200 - zetten), zetten: zetten, gewonnen: true, detail: zetten + " zetten" });
  }
  function teken() {
    rooster.innerHTML = "";
    for (var y = 0; y < H; y++) for (var x = 0; x < B; x++) {
      var k = x + "," + y, cel = document.createElement("div"), bg = "#fff";
      if (muren[k]) bg = "#2b3140"; else if (doelen[k]) bg = "#dcf5e6";
      cel.style.cssText = "width:54px;height:54px;border-radius:6px;background:" + bg + ";position:relative;border:1px solid #e6e8f0";
      if (dozen[k]) { var b = document.createElement("div"); b.style.cssText = "position:absolute;inset:7px;background:" + (doelen[k] ? "#0f9d58" : "#c98a3a") + ";border-radius:5px"; cel.appendChild(b); }
      if (speler.x === x && speler.y === y) { var p = document.createElement("div"); p.style.cssText = "position:absolute;inset:9px;background:#2563eb;border-radius:50%"; cel.appendChild(p); }
      rooster.appendChild(cel);
    }
  }
  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowup" || k === "w") stap(0, -1);
    else if (k === "arrowdown" || k === "s") stap(0, 1);
    else if (k === "arrowleft" || k === "a") stap(-1, 0);
    else if (k === "arrowright" || k === "d") stap(1, 0);
  });
  window.spelOpnieuw = nieuw; nieuw();
})();
