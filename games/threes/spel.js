// Threes: 1 en 2 maken 3; gelijken verdubbelen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 4, bord, score, klaar, doel = 384;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 84px)";
  rooster.style.gap = "10px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "1 + 2 wordt 3; gelijke blokken vanaf 3 verdubbelen. Haal 384.";
  vlak.appendChild(klad);
  var KLEUREN = { 1: "#dfe6f5", 2: "#cde3fb", 3: "#9ecbff", 6: "#7db6f5", 12: "#f2b179", 24: "#f59563",
    48: "#f67c5f", 96: "#f65e3b", 192: "#edcf72", 384: "#edc22e", 768: "#edb22e" };

  function nieuw() {
    bord = new Array(N * N).fill(0);
    score = 0; klaar = false;
    voeg(); voeg(); voeg();
    Speelhal.bezig(0);
    teken();
  }

  function voeg() {
    var vrij = [];
    bord.forEach(function (w, i) { if (!w) vrij.push(i); });
    if (!vrij.length) return;
    var i = vrij[Math.floor(Math.random() * vrij.length)];
    bord[i] = Math.random() < 0.85 ? 1 : 2;
  }

  function smelt(a, b) {
    if (!a || !b) return null;
    if (a === b && a >= 3) return a * 2;
    if ((a === 1 && b === 2) || (a === 2 && b === 1)) return 3;
    return null;
  }

  function schuif(rij) {
    var dicht = rij.filter(function (w) { return w; });
    var uit = [];
    for (var i = 0; i < dicht.length; i++) {
      var m = smelt(dicht[i], dicht[i + 1]);
      if (m) { uit.push(m); score += m; i++; }
      else uit.push(dicht[i]);
    }
    while (uit.length < N) uit.push(0);
    return uit.join() !== rij.join() ? uit : null;
  }

  function beweeg(richting) {
    if (klaar) return;
    var veranderd = false;
    for (var lijn = 0; lijn < N; lijn++) {
      var plekken = [];
      for (var i = 0; i < N; i++) plekken.push(richting.rij ? lijn * N + i : i * N + lijn);
      if (richting.om) plekken.reverse();
      var nieuw = schuif(plekken.map(function (p) { return bord[p]; }));
      if (nieuw) { veranderd = true; plekken.forEach(function (p, i) { bord[p] = nieuw[i]; }); }
    }
    if (!veranderd) return;
    Speelhal.bezig(score);
    voeg();
    teken();
    if (Math.max.apply(null, bord) >= doel) return einde(true);
    if (!kanNog()) einde(false);
  }

  function kanNog() {
    if (bord.indexOf(0) >= 0) return true;
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      var w = bord[y * N + x];
      if (x + 1 < N && smelt(w, bord[y * N + x + 1])) return true;
      if (y + 1 < N && smelt(w, bord[(y + 1) * N + x])) return true;
    }
    return false;
  }

  function einde(gewonnen) {
    klaar = true;
    Speelhal.klaar({ score: score, gewonnen: gewonnen, detail: "grootste blok " + Math.max.apply(null, bord) });
  }

  function teken() {
    rooster.innerHTML = "";
    bord.forEach(function (w) {
      var vak = document.createElement("div");
      vak.style.cssText = "width:84px;height:84px;border-radius:10px;display:grid;place-items:center;font-weight:700;" +
        "font-size:" + (w > 999 ? "1.3rem" : "1.9rem") + ";background:" + (KLEUREN[w] || "#f7f8fc") + ";" +
        "color:" + (w > 2 ? "#fff" : "#3a4a63") + ";border:1px solid " + (w ? "transparent" : "#e6e8f0");
      vak.textContent = w || "";
      rooster.appendChild(vak);
    });
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key;
    if (k === "ArrowUp") beweeg({ rij: true, om: false });
    else if (k === "ArrowDown") beweeg({ rij: true, om: true });
    else if (k === "ArrowLeft") beweeg({ rij: false, om: false });
    else if (k === "ArrowRight") beweeg({ rij: false, om: true });
  });
  var start = null;
  rooster.addEventListener("touchstart", function (e) { start = e.touches[0]; }, { passive: true });
  rooster.addEventListener("touchend", function (e) {
    if (!start) return;
    var t = e.changedTouches[0], dx = t.clientX - start.clientX, dy = t.clientY - start.clientY;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    if (Math.abs(dx) > Math.abs(dy)) beweeg(dx > 0 ? { rij: false, om: true } : { rij: false, om: false });
    else beweeg(dy > 0 ? { rij: true, om: true } : { rij: true, om: false });
    start = null;
  }, { passive: true });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
