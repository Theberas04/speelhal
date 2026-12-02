// Slangenrace: loods de slang door het doolhof naar de eindstreep.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KAART = [
    "###############",
    "#.............#",
    "#.###.#####.#.#",
    "#.#.......#.#.#",
    "#.#.#####.#.#.#",
    "#.#.#...#.#.#.#",
    "#.#.#.#.#.#.#.#",
    "#...#.#...#...#",
    "#.###.#####.###",
    "#.............#",
    "#.#####.#####.#",
    "#.....#.....#.#",
    "###.#.#.###.#.#",
    "#...#...#...#F#",
    "###############"
  ];
  var RIJ = KAART.length, KOL = KAART[0].length, T = 26;
  var B = KOL * T, H = RIJ * T;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Stuur de slang met de pijltjes of door te vegen naar de eindstreep rechtsonder.";
  vlak.appendChild(klad);

  var kop, pad, stappen, klaar;

  function nieuw() {
    kop = { c: 1, r: 1 }; pad = [{ c: 1, r: 1 }]; stappen = 0; klaar = false;
    Speelhal.bezig(0); teken();
  }
  function vrij(c, r) { return c >= 0 && r >= 0 && c < KOL && r < RIJ && KAART[r][c] !== "#"; }
  function stap(dc, dr) {
    if (klaar) return;
    var nc = kop.c + dc, nr = kop.r + dr;
    if (!vrij(nc, nr)) return;
    kop = { c: nc, r: nr }; pad.push(kop); stappen++;
    Speelhal.bezig(Math.max(0, 400 - stappen * 4));
    if (KAART[nr][nc] === "F") { klaar = true; teken(); return Speelhal.klaar({ score: Math.max(0, 400 - stappen * 4), zetten: stappen, gewonnen: true, detail: "uitgereden in " + stappen + " stappen" }); }
    if (stappen > 260) { klaar = true; teken(); return Speelhal.klaar({ score: 0, zetten: stappen, gewonnen: false, detail: "te veel stappen" }); }
    teken();
  }

  function teken() {
    stift.fillStyle = "#e9f7e6"; stift.fillRect(0, 0, B, H);
    for (var r = 0; r < RIJ; r++) for (var c = 0; c < KOL; c++) {
      if (KAART[r][c] === "#") { stift.fillStyle = "#3a2f45"; stift.fillRect(c * T, r * T, T, T); }
      else if (KAART[r][c] === "F") { stift.fillStyle = "#f4c020"; stift.fillRect(c * T + 3, r * T + 3, T - 6, T - 6); }
    }
    pad.forEach(function (p, i) { stift.fillStyle = i === pad.length - 1 ? "#0f9d58" : "#34c37a"; stift.fillRect(p.c * T + 3, p.r * T + 3, T - 6, T - 6); });
    stift.fillStyle = "#fff"; stift.font = "bold 16px system-ui, sans-serif";
    stift.fillText("Stappen " + stappen, 8, 20);
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowUp") stap(0, -1);
    else if (e.key === "ArrowDown") stap(0, 1);
    else if (e.key === "ArrowLeft") stap(-1, 0);
    else if (e.key === "ArrowRight") stap(1, 0);
  });
  var start = null;
  doek.addEventListener("pointerdown", function (e) { start = e.touches ? e.touches[0] : e; });
  doek.addEventListener("pointerup", function (e) {
    if (!start) return;
    var t = e.changedTouches ? e.changedTouches[0] : e;
    var dx = t.clientX - start.clientX, dy = t.clientY - start.clientY;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 16) { start = null; return; }
    if (Math.abs(dx) > Math.abs(dy)) stap(dx > 0 ? 1 : -1, 0); else stap(0, dy > 0 ? 1 : -1);
    start = null;
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
