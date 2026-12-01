// 2048 met blokkers: Blokken die niet meeschuiven.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 4, bord, score, klaar;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 84px)";
  rooster.style.gap = "10px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Pijltjes of vegen. De donkere blokkers blijven staan. Maak 2048.";
  vlak.appendChild(klad);
  var KLEUREN = { 2: "#eee4da", 4: "#ede0c8", 8: "#f2b179", 16: "#f59563", 32: "#f67c5f", 64: "#f65e3b",
    128: "#edcf72", 256: "#edcc61", 512: "#edc850", 1024: "#edc53f", 2048: "#edc22e" };

  function nieuw() {
    bord = new Array(N * N).fill(0);
    score = 0; klaar = false;
    bord[5] = -1; bord[10] = -1;   // twee vaste blokkers
    voeg(); voeg();
    Speelhal.bezig(0);
    teken();
  }

  function voeg() {
    var vrij = [];
    bord.forEach(function (w, i) { if (w === 0) vrij.push(i); });
    if (!vrij.length) return;
    var i = vrij[Math.floor(Math.random() * vrij.length)];
    bord[i] = Math.random() < 0.9 ? 2 : 4;
  }

  function schuifSeg(seg) {
    var dicht = seg.filter(function (w) { return w > 0; });
    var uit = [];
    for (var i = 0; i < dicht.length; i++) {
      if (dicht[i] === dicht[i + 1]) { uit.push(dicht[i] * 2); score += dicht[i] * 2; i++; }
      else uit.push(dicht[i]);
    }
    while (uit.length < seg.length) uit.push(0);
    return uit;
  }

  function schuifLijn(lijn) {
    var uit = lijn.slice();
    var startpunt = 0;
    for (var i = 0; i <= lijn.length; i++) {
      if (i === lijn.length || lijn[i] === -1) {
        var seg = lijn.slice(startpunt, i);
        var nieuw = schuifSeg(seg);
        for (var j = 0; j < nieuw.length; j++) uit[startpunt + j] = nieuw[j];
        startpunt = i + 1;
      }
    }
    return uit;
  }

  function beweeg(richting) {
    if (klaar) return;
    var veranderd = false;
    for (var lijn = 0; lijn < N; lijn++) {
      var plekken = [];
      for (var i = 0; i < N; i++) plekken.push(richting.rij ? lijn * N + i : i * N + lijn);
      if (richting.om) plekken.reverse();
      var oud = plekken.map(function (p) { return bord[p]; });
      var nieuw = schuifLijn(oud);
      if (nieuw.join() !== oud.join()) {
        veranderd = true;
        plekken.forEach(function (p, i) { bord[p] = nieuw[i]; });
      }
    }
    if (!veranderd) return;
    Speelhal.bezig(score);
    voeg();
    teken();
    if (bord.indexOf(2048) >= 0) return einde(true);
    if (!kanNog()) einde(false);
  }

  function kanNog() {
    if (bord.indexOf(0) >= 0) return true;
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      var w = bord[y * N + x];
      if (w > 0) {
        if (x + 1 < N && bord[y * N + x + 1] === w) return true;
        if (y + 1 < N && bord[(y + 1) * N + x] === w) return true;
      }
    }
    return false;
  }

  function einde(gewonnen) {
    klaar = true;
    var grootste = 0;
    bord.forEach(function (w) { if (w > grootste) grootste = w; });
    Speelhal.klaar({ score: score, gewonnen: gewonnen, detail: "grootste blok " + grootste });
  }

  function teken() {
    rooster.innerHTML = "";
    bord.forEach(function (w) {
      var vak = document.createElement("div");
      if (w === -1) {
        vak.style.cssText = "width:84px;height:84px;border-radius:10px;background:#3b4252;border:1px solid #2b3140";
      } else {
        vak.style.cssText = "width:84px;height:84px;border-radius:10px;display:grid;place-items:center;font-weight:700;" +
          "font-size:" + (w > 999 ? "1.4rem" : "1.9rem") + ";background:" + (KLEUREN[w] || "#f7f8fc") + ";" +
          "color:" + (w > 4 ? "#fff" : "#776e65") + ";border:1px solid " + (w ? "transparent" : "#e6e8f0");
        vak.textContent = w || "";
      }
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
