// Schaak-lite: schuif je dame en pak de zwarte koning, voordat hij jou pakt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 6;
  var stukken, gekozen, klaar, zetten;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 52px)";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    stukken = [
      { x: 0, y: 5, soort: "D", kant: "wit" },
      { x: 5, y: 0, soort: "K", kant: "zwart" },
      { x: 1, y: 1, soort: "T", kant: "zwart" },
      { x: 4, y: 3, soort: "T", kant: "zwart" }
    ];
    gekozen = null; klaar = false; zetten = 0;
    Speelhal.bezig(0);
    klad.textContent = "Jij bent de witte dame (D). Schuif in rechte lijn of diagonaal en pak de zwarte koning (K).";
    teken();
  }
  function op(x, y) {
    for (var i = 0; i < stukken.length; i++) if (stukken[i].x === x && stukken[i].y === y) return stukken[i];
    return null;
  }
  function kanBewegen(van, tx, ty) {
    if (van.x === tx && van.y === ty) return false;
    var dx = tx - van.x, dy = ty - van.y;
    if (dx !== 0 && dy !== 0 && Math.abs(dx) !== Math.abs(dy)) return false;
    var sx = Math.sign(dx), sy = Math.sign(dy);
    var cx = van.x + sx, cy = van.y + sy;
    while (cx !== tx || cy !== ty) {
      if (op(cx, cy)) return false;
      cx += sx; cy += sy;
    }
    return true;
  }
  function tik(x, y) {
    if (klaar) return;
    var p = op(x, y);
    if (gekozen === null) {
      if (p && p.kant === "wit") { gekozen = p; teken(); }
      return;
    }
    if (p && p.kant === "wit") { gekozen = p; teken(); return; }
    if (!kanBewegen(gekozen, x, y)) { klad.textContent = "Die zet mag niet."; return; }
    if (p) {
      if (p.soort === "K") {
        stukken.splice(stukken.indexOf(p), 1);
        gekozen.x = x; gekozen.y = y;
        teken(); einde(true);
        return;
      }
      stukken.splice(stukken.indexOf(p), 1);
    }
    gekozen.x = x; gekozen.y = y;
    zetten++;
    gekozen = null;
    Speelhal.bezig(gezetten());
    if (zwarteZet()) { if (einde(false)) return; }
    teken();
  }
  function gezetten() { return zetten; }
  function buur(a, b) { return Math.abs(a.x - b.x) <= 1 && Math.abs(a.y - b.y) <= 1 && !(a.x === b.x && a.y === b.y); }
  function zwarteZet() {
    var dame = null;
    for (var i = 0; i < stukken.length; i++) if (stukken[i].kant === "wit") dame = stukken[i];
    if (!dame) return false;
    for (var j = 0; j < stukken.length; j++) {
      var s = stukken[j];
      if (s.kant !== "zwart") continue;
      if (buur(s, dame)) { stukken.splice(j, 1); return true; }
      var dx = Math.sign(dame.x - s.x), dy = Math.sign(dame.y - s.y);
      var nx = s.x + dx, ny = s.y + dy;
      if (!op(nx, ny) && nx >= 0 && ny >= 0 && nx < N && ny < N) { s.x = nx; s.y = ny; }
    }
    return false;
  }
  function einde(gewonnen) {
    klaar = true;
    var ms = 0;
    klad.textContent = gewonnen ? "De koning is gepakt!" : "De zwarte stukken pakten je dame.";
    Speelhal.klaar({ score: Math.max(1, 200 - zetten * 3), zetten: zetten, gewonnen: gewonnen, detail: zetten + " zetten" });
    return true;
  }
  function teken() {
    rooster.innerHTML = "";
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      var cel = document.createElement("button");
      cel.type = "button";
      cel.className = "knopje";
      cel.style.cssText = "width:52px;height:52px;border-radius:6px;font:800 1.4rem system-ui;background:" +
        ((x + y) % 2 ? "#dbeafe" : "#eef2f9");
      var p = op(x, y);
      if (p) {
        cel.textContent = p.soort;
        cel.style.color = p.kant === "wit" ? "#2563eb" : "#111827";
        cel.style.borderColor = (gekozen === p) ? "#2563eb" : "#cbd5e1";
        cel.style.borderWidth = (gekozen === p) ? "3px" : "1px";
      }
      cel.addEventListener("click", function (xx, yy) { return function () { tik(xx, yy); }; }(x, y));
      rooster.appendChild(cel);
    }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();