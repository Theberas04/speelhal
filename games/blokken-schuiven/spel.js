// Blokken schuiven (Rush Hour): rijd de rode auto naar de uitgang.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var BLOKKEN = [
    { id: "R", x: 0, y: 2, w: 2, h: 1 },
    { id: "A", x: 2, y: 0, w: 1, h: 2 },
    { id: "B", x: 2, y: 2, w: 1, h: 2 },
    { id: "C", x: 4, y: 0, w: 1, h: 3 },
    { id: "D", x: 5, y: 1, w: 1, h: 2 },
    { id: "E", x: 3, y: 3, w: 2, h: 1 },
    { id: "F", x: 0, y: 4, w: 2, h: 1 }
  ];
  var B = 6, H = 6, UIT = 2;
  var blokken, keuze, zetten, klaar;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + B + ", 62px)";
  rooster.style.gap = "2px";
  vlak.appendChild(rooster);
  var meld = document.createElement("p"); meld.className = "klad";
  meld.textContent = "Klik een blok en schuif het met de pijltjes.";
  vlak.appendChild(meld);

  function nieuw() {
    blokken = BLOKKEN.map(function (b) { return { id: b.id, x: b.x, y: b.y, w: b.w, h: b.h }; });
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
    for (var a = 0; a < b.w; a++) for (var c = 0; c < b.h; c++) {
      if (bezet(nx + a, ny + c, keuze)) return;
    }
    b.x = nx; b.y = ny; zetten++; Speelhal.bezig(zetten); teken(); controleer();
  }
  function controleer() {
    for (var i = 0; i < blokken.length; i++) {
      if (blokken[i].id === "R" && blokken[i].x + blokken[i].w === B) {
        klaar = true; meld.textContent = "De auto is vrij! (" + zetten + " zetten)";
        Speelhal.klaar({ score: Math.max(1, 200 - zetten), zetten: zetten, gewonnen: true, detail: zetten + " zetten" });
      }
    }
  }
  function teken() {
    rooster.innerHTML = "";
    for (var y = 0; y < H; y++) for (var x = 0; x < B; x++) {
      var cel = document.createElement("div");
      cel.style.cssText = "width:62px;height:62px;border-radius:7px;background:#f7f8fc;border:1px solid #e6e8f0";
      if (y === UIT) cel.style.background = "#fff7e0";
      var b = null;
      for (var i = 0; i < blokken.length; i++) {
        var t = blokken[i];
        if (x >= t.x && x < t.x + t.w && y >= t.y && y < t.y + t.h) { b = { i: i, t: t }; break; }
      }
      if (b) {
        var kleur = b.t.id === "R" ? "#e03b3b" : (b.i === keuze ? "#2563eb" : "#6b7ba8");
        cel.style.background = kleur;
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
