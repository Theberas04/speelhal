// Letters rapen: klik buurletters en vorm de woorden (zoals Boggle).
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ROOSTER = ["KVSRRE", "OHATSI", "FTRNDN", "OFELIX", "BOGTEA", "KERTRT"], PADEN = {"REIS": [[0, 4], [0, 5], [1, 5], [1, 4]], "KOFFER": [[0, 0], [1, 0], [2, 0], [3, 1], [3, 2], [2, 2]], "TREIN": [[5, 3], [5, 4], [4, 4], [3, 4], [2, 5]], "STRAND": [[0, 2], [1, 3], [0, 3], [1, 2], [2, 3], [2, 4]], "BOOT": [[4, 0], [4, 1], [3, 0], [2, 1]], "HOTEL": [[1, 1], [1, 0], [2, 1], [3, 2], [3, 3]], "BERG": [[4, 0], [5, 1], [5, 2], [4, 2]], "TAXI": [[5, 5], [4, 5], [3, 5], [3, 4]]}, WOORDEN = ["REIS", "KOFFER", "TREIN", "STRAND", "BOOT", "HOTEL", "BERG", "TAXI"];
  var B = ROOSTER.length;
  var pad, gevonden, klaar;
  var doos = document.createElement("div");
  doos.className = "grid"; doos.style.gap = "4px";
  vlak.appendChild(doos);
  var vak = document.createElement("div");
  vak.style.cssText = "font:700 1.3rem system-ui;letter-spacing:.15rem;text-align:center;min-height:1.8rem";
  vlak.appendChild(vak);
  var lijst = document.createElement("p"); lijst.className = "klad"; vlak.appendChild(lijst);

  function buren(a, b) {
    var dr = Math.abs(a[0] - b[0]), dc = Math.abs(a[1] - b[1]);
    return dr <= 1 && dc <= 1 && !(dr === 0 && dc === 0);
  }

  function nieuw() {
    pad = []; gevonden = {}; klaar = false;
    Speelhal.bezig(0); teken();
  }

  function klik(r, c) {
    if (klaar) return;
    if (pad.length && !buren(pad[pad.length - 1], [r, c])) return;
    if (pad.some(function (p) { return p[0] === r && p[1] === c; })) return;
    pad.push([r, c]);
    var s = pad.map(function (p) { return ROOSTER[p[0]][p[1]]; }).join("");
    WOORDEN.forEach(function (w) { if (!gevonden[w] && w === s) { gevonden[w] = true; } });
    Speelhal.bezig(Object.keys(gevonden).length * 20);
    teken();
    if (pad.length >= 8) pad = [];
    var alle = WOORDEN.every(function (w) { return gevonden[w]; });
    if (alle) einde();
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({ score: WOORDEN.length * 20, gewonnen: true,
      detail: "alle " + WOORDEN.length + " woorden gevonden" });
  }

  function teken() {
    doos.innerHTML = "";
    doos.style.gridTemplateColumns = "repeat(" + B + ", 54px)";
    for (var r = 0; r < B; r++) for (var c = 0; c < B; c++) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      b.style.cssText = "width:54px;height:54px;font-weight:700;font-size:1.2rem;border-radius:9px;";
      b.textContent = ROOSTER[r][c];
      if (pad.some(function (p) { return p[0] === r && p[1] === c; })) b.style.background = "#dbeafe";
      (function (rr, cc) { b.addEventListener("click", function () { klik(rr, cc); }); })(r, c);
      doos.appendChild(b);
    }
    vak.textContent = pad.map(function (p) { return ROOSTER[p[0]][p[1]]; }).join("") || "Klik letters die aan elkaar grenzen.";
    lijst.textContent = "Gevonden: " + (WOORDEN.filter(function (w) { return gevonden[w]; }).join(", ") || "— nog niets") +
      " (van de " + WOORDEN.length + ")";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();