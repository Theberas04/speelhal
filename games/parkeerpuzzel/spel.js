// Parkeerpuzzel: schuif de auto's opzij en rijd de rode auto naar de uitgang.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 6, MAAT = 52;
  var autos, gekozen, zetten, klaar, startTijd;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", " + MAAT + "px)";
  rooster.style.gap = "3px";
  vlak.appendChild(rooster);

  var knoppen = document.createElement("div");
  knoppen.style.cssText = "display:flex;gap:.4rem;margin-top:.6rem";
  vlak.appendChild(knoppen);
  var klad = document.createElement("p"); klad.className = "klad";
  klad.textContent = "Klik een auto aan en schuif hem met de pijlen of de knoppen. De rode auto moet rechts eruit.";
  vlak.appendChild(klad);

  function maakKnop(tekst, dx, dy) {
    var k = document.createElement("button");
    k.type = "button"; k.className = "knopje klein"; k.textContent = tekst;
    k.addEventListener("click", function () { schuif(dx, dy); });
    knoppen.appendChild(k);
  }

  function nieuw() {
    autos = [
      { x: 0, y: 2, len: 2, h: true, kleur: "#ef4444", rood: true },
      { x: 3, y: 2, len: 2, h: false, kleur: "#38bdf8" },
      { x: 4, y: 2, len: 2, h: false, kleur: "#f59e0b" },
      { x: 1, y: 0, len: 2, h: true, kleur: "#22c55e" },
      { x: 1, y: 4, len: 3, h: true, kleur: "#a855f7" },
      { x: 5, y: 3, len: 3, h: false, kleur: "#94a3b8" }
    ];
    gekozen = -1; zetten = 0; klaar = false; startTijd = performance.now();
    Speelhal.bezig(0);
    teken();
  }

  function bezet(x, y, behalve) {
    if (x < 0 || y < 0 || x >= N || y >= N) return true;
    for (var i = 0; i < autos.length; i++) {
      if (i === behalve) continue;
      var a = autos[i];
      var ax = a.h ? a.x + a.len : a.x + 1;
      var ay = a.h ? a.y + 1 : a.y + a.len;
      if (x >= a.x && x < ax && y >= a.y && y < ay) return true;
    }
    return false;
  }

  function schuif(dx, dy) {
    if (klaar || gekozen < 0) return;
    var a = autos[gekozen];
    if (a.h && dy !== 0) return;
    if (!a.h && dx !== 0) return;
    var vrij = true;
    for (var i = 0; i < a.len; i++) {
      var cx = a.h ? a.x + i + dx : a.x + dx;
      var cy = a.h ? a.y + dy : a.y + i + dy;
      if (bezet(cx, cy, gekozen)) vrij = false;
    }
    if (!vrij) return;
    a.x += dx; a.y += dy; zetten++;
    Speelhal.bezig(zetten);
    teken();
    if (a.rood && a.x + a.len >= N) einde();
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({ score: zetten, tijdMs: Math.round(performance.now() - startTijd), zetten: zetten, gewonnen: true, detail: "geparkeerd in " + zetten + " zetten" });
  }

  function teken() {
    rooster.innerHTML = "";
    var vakken = [];
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      var vak = document.createElement("div");
      vak.style.cssText = "width:" + MAAT + "px;height:" + MAAT + "px;border-radius:8px;background:#f1f2f7;border:1px solid #e6e8f0;position:relative";
      if (y === 2 && x === N - 1) vak.style.background = "#fef3c7";
      rooster.appendChild(vak);
      vakken.push(vak);
    }
    autos.forEach(function (a, i) {
      var plek = vakken[a.y * N + a.x];
      var blok = document.createElement("div");
      var w = a.h ? MAAT * a.len + (a.len - 1) * 3 : MAAT;
      var h = a.h ? MAAT : MAAT * a.len + (a.len - 1) * 3;
      blok.style.cssText = "width:" + w + "px;height:" + h + "px;border-radius:8px;background:" + a.kleur +
        ";border:2px solid " + (i === gekozen ? "#111827" : "transparent") + ";cursor:pointer;position:absolute;left:0;top:0;z-index:2";
      plek.appendChild(blok);
      blok.addEventListener("click", function (e) { e.stopPropagation(); gekozen = i; teken(); });
    });
  }

  maakKnop("Links", -1, 0);
  maakKnop("Rechts", 1, 0);
  maakKnop("Boven", 0, -1);
  maakKnop("Onder", 0, 1);
  document.addEventListener("keydown", function (e) {
    var k = e.key;
    if (k === "ArrowLeft" || k === "a") schuif(-1, 0);
    else if (k === "ArrowRight" || k === "d") schuif(1, 0);
    else if (k === "ArrowUp" || k === "w") schuif(0, -1);
    else if (k === "ArrowDown" || k === "s") schuif(0, 1);
  });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
