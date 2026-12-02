// Boter-kaas-en-eieren: 4 op een rij. Jij tegen de computer.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 7, H = 6, K = 4, CEL = 46;
  var bord, klaar, beurt, begin, zetten;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + B + ", " + CEL + "px)";
  rooster.style.gap = "5px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  var LIJNEN = (function () {
    var uit = [], r, c, l, s;
    for (r = 0; r < H; r++) for (c = 0; c <= B - K; c++) { l = []; for (s = 0; s < K; s++) l.push(r * B + c + s); uit.push(l); }
    for (c = 0; c < B; c++) for (r = 0; r <= H - K; r++) { l = []; for (s = 0; s < K; s++) l.push((r + s) * B + c); uit.push(l); }
    for (r = 0; r <= H - K; r++) for (c = 0; c <= B - K; c++) { l = []; for (s = 0; s < K; s++) l.push((r + s) * B + c + s); uit.push(l); }
    for (r = 0; r <= H - K; r++) for (c = K - 1; c < B; c++) { l = []; for (s = 0; s < K; s++) l.push((r + s) * B + c - s); uit.push(l); }
    return uit;
  })();
  function winnaar(b) {
    for (var i = 0; i < LIJNEN.length; i++) {
      var a = b[LIJNEN[i][0]], ok = true;
      for (var j = 1; j < K; j++) if (b[LIJNEN[i][j]] !== a) ok = false;
      if (a && ok) return a;
    }
    return b.indexOf(0) < 0 ? 3 : 0;
  }
  function nieuw() {
    bord = new Array(B * H).fill(0);
    klaar = false; beurt = 1; begin = Date.now(); zetten = 0;
    klad.textContent = "Jij bent kruisje en begint. " + K + " op een rij wint.";
    Speelhal.bezig(0);
    teken();
  }
  function einde(u) {
    klaar = true;
    var gewonnen = u === 1;
    Speelhal.klaar({ score: gewonnen ? 100 : u === 3 ? 30 : 0, gewonnen: gewonnen, tijdMs: Date.now() - begin, zetten: zetten,
      detail: gewonnen ? "Gewonnen!" : u === 3 ? "Gelijk." : "Verloren." });
  }
  function klik(i) {
    if (klaar || beurt !== 1 || bord[i]) return;
    bord[i] = 1; zetten++; teken();
    var u = winnaar(bord);
    if (u) return einde(u);
    beurt = 2; setTimeout(comp, 260);
  }
  function comp() {
    if (klaar || beurt !== 2) return;
    var i, win = -1, blok = -1;
    for (i = 0; i < bord.length; i++) if (!bord[i]) { bord[i] = 2; if (winnaar(bord) === 2) { win = i; bord[i] = 0; break; } bord[i] = 0; }
    if (win < 0) for (i = 0; i < bord.length; i++) if (!bord[i]) { bord[i] = 1; if (winnaar(bord) === 1) { blok = i; bord[i] = 0; break; } bord[i] = 0; }
    var kies = win >= 0 ? win : blok >= 0 ? blok : -1;
    if (kies < 0) {
      var midden = [];
      for (i = 0; i < bord.length; i++) if (!bord[i]) {
        var r = Math.floor(i / B), c = i % B;
        if (r > 0 && r < H - 1 && c > 0 && c < B - 1) midden.push(i);
      }
      var vrij = midden.length ? midden : bord.map(function (v, k) { return v ? -1 : k; }).filter(function (k) { return k >= 0; });
      kies = vrij.length ? vrij[Math.floor(Math.random() * vrij.length)] : bord.indexOf(0);
    }
    if (kies < 0) return einde(3);
    bord[kies] = 2; teken();
    var u = winnaar(bord);
    if (u) return einde(u);
    beurt = 1;
  }
  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < bord.length; i++) {
      var knop = document.createElement("button");
      knop.type = "button"; knop.className = "knopje";
      knop.style.cssText = "width:" + CEL + "px;height:" + CEL + "px;font-size:" + Math.round(CEL * 0.5) + "px;border-radius:10px;background:#fff;color:" +
        (bord[i] === 1 ? "#c0272d" : "#2563eb") + ";";
      knop.textContent = bord[i] === 1 ? "\u2716" : bord[i] === 2 ? "\u25CB" : "";
      (function (index) { knop.addEventListener("click", function () { klik(index); }); })(i);
      rooster.appendChild(knop);
    }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();