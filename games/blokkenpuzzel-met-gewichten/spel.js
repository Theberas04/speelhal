// Blokkenpuzzel met gewichten: duw elk blok op zijn plek. Elk blok heeft een gewicht.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var NIVEAU = [
    "########",
    "#      #",
    "# @    #",
    "# $ .  #",
    "# $ .  #",
    "# $ .  #",
    "#      #",
    "########"
  ];
  var BR = NIVEAU[0].length, HO = NIVEAU.length;
  var muren, blokken, doelen, speler, zetten, klaar;
  var bord = document.createElement("div");
  bord.className = "grid";
  bord.style.gridTemplateColumns = "repeat(" + BR + ", 46px)";
  bord.style.gap = "2px";
  vlak.appendChild(bord);
  var knoppen = document.createElement("div");
  knoppen.style.cssText = "display:flex;gap:8px;margin-top:10px";
  vlak.appendChild(knoppen);
  var meld = document.createElement("p"); meld.className = "klad";
  meld.textContent = "Beweeg met de pijltjes of WASD en duw elk blok op een stip.";
  vlak.appendChild(meld);

  function nieuw() {
    muren = {}; blokken = {}; doelen = {}; zetten = 0; klaar = false;
    for (var y = 0; y < HO; y++) for (var x = 0; x < BR; x++) {
      var t = NIVEAU[y].charAt(x), i = y * BR + x;
      if (t === "#") muren[i] = true;
      else if (t === "$") blokken[i] = true;
      else if (t === ".") doelen[i] = true;
      else if (t === "@") speler = i;
    }
    Speelhal.bezig(0);
    teken();
  }

  function gewicht(i) { var n = 0; for (var k in blokken) { if (+k === i) return 1; } return 0; }

  function stap(dx, dy) {
    if (klaar) return;
    var x = speler % BR, y = Math.floor(speler / BR);
    var nx = x + dx, ny = y + dy, n = ny * BR + nx;
    if (nx < 0 || ny < 0 || nx >= BR || ny >= HO || muren[n]) return;
    if (blokken[n]) {
      var bx = nx + dx, by = ny + dy, b = by * BR + bx;
      if (bx < 0 || by < 0 || bx >= BR || by >= HO || muren[b] || blokken[b]) return;
      delete blokken[n]; blokken[b] = true;
    }
    speler = n;
    zetten++;
    Speelhal.bezig(zetten);
    teken();
    controleer();
  }

  function controleer() {
    for (var d in doelen) if (!blokken[d]) return;
    klaar = true;
    meld.textContent = "Alle blokken staan op hun plek! (" + zetten + " stappen)";
    Speelhal.klaar({ score: Math.max(1, 300 - zetten), zetten: zetten, gewonnen: true, detail: zetten + " stappen" });
  }

  function teken() {
    bord.innerHTML = "";
    for (var i = 0; i < BR * HO; i++) {
      var cel = document.createElement("div");
      var bg = "#ffffff", kleur = "#1b1f2a", tekst = "";
      if (muren[i]) bg = "#2b3140";
      else if (doelen[i] && blokken[i]) bg = "#b7ecc7";
      else if (doelen[i]) bg = "#e6f7ec";
      else if (blokken[i]) bg = "#d9e2ff";
      if (speler === i && !doelen[i]) bg = "#ffffff";
      cel.style.cssText = "width:46px;height:46px;border-radius:7px;display:grid;place-items:center;font-weight:700;background:" + bg + ";color:" + kleur;
      if (blokken[i]) { cel.style.border = "2px solid #2563eb"; cel.textContent = "3"; }
      if (doelen[i]) { cel.style.border = "2px dashed #0f9d58"; }
      if (speler === i) {
        var dot = document.createElement("span");
        dot.style.cssText = "width:20px;height:20px;border-radius:50%;background:#e08b3b;display:block";
        cel.appendChild(dot);
      }
      bord.appendChild(cel);
    }
  }

  function maakKnop(teken, dx, dy) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "knopje klein"; b.textContent = teken;
    b.addEventListener("click", function () { stap(dx, dy); });
    knoppen.appendChild(b);
    return b;
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowup" || k === "w") stap(0, -1);
    else if (k === "arrowdown" || k === "s") stap(0, 1);
    else if (k === "arrowleft" || k === "a") stap(-1, 0);
    else if (k === "arrowright" || k === "d") stap(1, 0);
  });

  window.spelOpnieuw = nieuw;
  maakKnop("\u2191", 0, -1); maakKnop("\u2193", 0, 1); maakKnop("\u2190", -1, 0); maakKnop("\u2192", 1, 0);
  nieuw();
})();