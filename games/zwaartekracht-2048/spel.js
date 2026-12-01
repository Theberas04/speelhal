// Zwaartekracht 2048: Blokken vallen naar beneden.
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
  klad.textContent = "Links en rechts schuiven; daarna zakt alles naar beneden. Maak 2048.";
  vlak.appendChild(klad);
  var KLEUREN = { 2: "#eee4da", 4: "#ede0c8", 8: "#f2b179", 16: "#f59563", 32: "#f67c5f", 64: "#f65e3b",
    128: "#edcf72", 256: "#edcc61", 512: "#edc850", 1024: "#edc53f", 2048: "#edc22e" };

  function nieuw() {
    bord = new Array(N * N).fill(0);
    score = 0; klaar = false;
    voeg(); voeg();
    zwaartekracht();
    Speelhal.bezig(0);
    teken();
  }

  function voeg() {
    var vrij = [];
    bord.forEach(function (w, i) { if (!w) vrij.push(i); });
    if (!vrij.length) return;
    var i = vrij[Math.floor(Math.random() * vrij.length)];
    bord[i] = Math.random() < 0.9 ? 2 : 4;
  }

  function schuif(rij) {
    var dicht = rij.filter(function (w) { return w; });
    var uit = [];
    for (var i = 0; i < dicht.length; i++) {
      if (dicht[i] === dicht[i + 1]) { uit.push(dicht[i] * 2); score += dicht[i] * 2; i++; }
      else uit.push(dicht[i]);
    }
    while (uit.length < N) uit.push(0);
    return uit.join() !== rij.join() ? uit : null;
  }

  function zwaartekracht() {
    var veranderd = false;
    for (var x = 0; x < N; x++) {
      var kol = [];
      for (var y = N - 1; y >= 0; y--) kol.push(bord[y * N + x]);   // onderaan eerst
      var dicht = kol.filter(function (w) { return w > 0; });
      var uit = [];
      for (var i = 0; i < dicht.length; i++) {
        if (dicht[i] === dicht[i + 1]) { uit.push(dicht[i] * 2); score += dicht[i] * 2; i++; }
        else uit.push(dicht[i]);
      }
      while (uit.length < N) uit.push(0);
      for (var k = 0; k < N; k++) {
        var idx = (N - 1 - k) * N + x;
        if (bord[idx] !== uit[k]) { bord[idx] = uit[k]; veranderd = true; }
      }
    }
    return veranderd;
  }

  function beweeg(richting) {
    if (klaar) return;
    var voor = bord.join();
    var veranderd = false;
    for (var lijn = 0; lijn < N; lijn++) {
      var plekken = [];
      for (var i = 0; i < N; i++) plekken.push(lijn * N + i);
      if (richting.om) plekken.reverse();
      var nieuw = schuif(plekken.map(function (p) { return bord[p]; }));
      if (nieuw) { veranderd = true; plekken.forEach(function (p, i) { bord[p] = nieuw[i]; }); }
    }
    if (zwaartekracht()) veranderd = true;
    if (!veranderd || bord.join() === voor) return;
    Speelhal.bezig(score);
    voeg();
    zwaartekracht();
    teken();
    if (bord.indexOf(2048) >= 0) return einde(true);
    if (!kanNog()) einde(false);
  }

  function kanNog() {
    if (bord.indexOf(0) >= 0) return true;
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      var w = bord[y * N + x];
      if (x + 1 < N && bord[y * N + x + 1] === w) return true;
      if (y + 1 < N && bord[(y + 1) * N + x] === w) return true;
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
        "font-size:" + (w > 999 ? "1.4rem" : "1.9rem") + ";background:" + (KLEUREN[w] || "#f7f8fc") + ";" +
        "color:" + (w > 4 ? "#fff" : "#776e65") + ";border:1px solid " + (w ? "transparent" : "#e6e8f0");
      vak.textContent = w || "";
      rooster.appendChild(vak);
    });
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key;
    if (k === "ArrowLeft" || k === "a") beweeg({ om: false });
    else if (k === "ArrowRight" || k === "d") beweeg({ om: true });
    else if (k === "ArrowDown" || k === "s") beweeg({ om: Math.random() < 0.5 });
  });
  var start = null;
  rooster.addEventListener("touchstart", function (e) { start = e.touches[0]; }, { passive: true });
  rooster.addEventListener("touchend", function (e) {
    if (!start) return;
    var t = e.changedTouches[0], dx = t.clientX - start.clientX, dy = t.clientY - start.clientY;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    if (Math.abs(dx) > Math.abs(dy)) beweeg(dx > 0 ? { om: true } : { om: false });
    else beweeg({ om: Math.random() < 0.5 });
    start = null;
  }, { passive: true });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
