// T-puzzel: schuif de blokken zodat het grote blok onderaan het midden bereikt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var START = [
    { id: "T", x: 1, y: 0, w: 2, h: 2 },
    { id: "a", x: 0, y: 0, w: 1, h: 2 },
    { id: "b", x: 3, y: 0, w: 1, h: 2 },
    { id: "c", x: 0, y: 2, w: 2, h: 1 },
    { id: "d", x: 2, y: 2, w: 2, h: 1 },
    { id: "e", x: 1, y: 3, w: 1, h: 2 },
    { id: "f", x: 2, y: 3, w: 1, h: 2 }
  ];
  var B = 4, H = 5, DOEL = { x: 1, y: 3 };
  var blokken, keuze, zetten, klaar;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + B + ", 78px)";
  rooster.style.gap = "3px";
  vlak.appendChild(rooster);
  var meld = document.createElement("p"); meld.className = "klad";
  meld.textContent = "Klik een blok en schuif het met de pijltjes. Het grote blok moet naar de groene plek.";
  vlak.appendChild(meld);

  function nieuw() {
    blokken = START.map(function (b) { return { id: b.id, x: b.x, y: b.y, w: b.w, h: b.h }; });
    keuze = null; zetten = 0; klaar = false;
    Speelhal.bezig(0); teken();
  }
  function bezet(x, y, negeer) {
    for (var i = 0; i < blokken.length; i++) {
      var b = blokken[i];
      if (i === negeer) continue;
      if (x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h) return true;
    }
    return false;
  }
  function schuif(dx, dy) {
    if (klaar || keuze === null) return;
    var b = blokken[keuze];
    if (b.w > 1 && dx === 0) return;
    if (b.h > 1 && dy === 0) return;
    var nx = b.x + dx, ny = b.y + dy;
    if (nx < 0 || ny < 0 || nx + b.w > B || ny + b.h > H) return;
    for (var a = 0; a < b.w; a++) for (var c = 0; c < b.h; c++) if (bezet(nx + a, ny + c, keuze)) return;
    b.x = nx; b.y = ny; zetten++; Speelhal.bezig(zetten); teken(); controleer();
  }
  function controleer() {
    for (var i = 0; i < blokken.length; i++) {
      if (blokken[i].id === "T" && blokken[i].x === DOEL.x && blokken[i].y === DOEL.y) {
        klaar = true; meld.textContent = "Het grote blok staat goed! (" + zetten + " zetten)";
        Speelhal.klaar({ score: Math.max(1, 300 - zetten), zetten: zetten, gewonnen: true, detail: zetten + " zetten" });
      }
    }
  }
  function teken() {
    rooster.innerHTML = "";
    for (var y = 0; y < H; y++) for (var x = 0; x < B; x++) {
      var cel = document.createElement("div");
      var isDoel = (x >= DOEL.x && x < DOEL.x + 2 && y >= DOEL.y && y < DOEL.y + 2);
      cel.style.cssText = "width:78px;height:78px;border-radius:8px;background:" + (isDoel ? "#dcf5e6" : "#f7f8fc") + ";border:1px solid #e6e8f0";
      var b = null;
      for (var i = 0; i < blokken.length; i++) {
        var t = blokken[i];
        if (x >= t.x && x < t.x + t.w && y >= t.y && y < t.y + t.h) { b = { i: i, t: t }; break; }
      }
      if (b) {
        cel.style.background = b.t.id === "T" ? "#2563eb" : (b.i === keuze ? "#7c3aed" : "#9aa3bd");
        cel.style.borderColor = "#1b1f2a";
        cel.addEventListener("click", function (ii) { return function () { if (!klaar) { keuze = (keuze === ii ? null : ii); teken(); } }; }(b.i));
      }
      rooster.appendChild(cel);
    }
  }
  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowup" || k === "w") schuif(0, -1);
    else if (k === "arrowdown" || k === "s") schuif(0, 1);
    else if (k === "arrowleft" || k === "a") schuif(-1, 0);
    else if (k === "arrowright" || k === "d") schuif(1, 0);
  });
  window.spelOpnieuw = nieuw; nieuw();
})();
