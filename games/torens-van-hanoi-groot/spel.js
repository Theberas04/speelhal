// Torens van Hanoi groot: verplaats zeven schijven naar de derde paal.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 7;
  var doek = document.createElement("canvas");
  doek.width = 600; doek.height = 320;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var meld = document.createElement("p"); meld.className = "klad";
  vlak.appendChild(meld);
  var torens, keuze, zetten, klaar;
  var PALEN = [110, 300, 490];

  function nieuw() {
    torens = [[], [], []];
    for (var i = AANTAL; i >= 1; i--) torens[0].push(i);
    keuze = -1; zetten = 0; klaar = false;
    meld.textContent = "Klik een paal om de bovenste schijf op te pakken, dan een andere paal.";
    Speelhal.bezig(0); teken();
  }
  function verplaats(i, j) {
    if (!torens[i].length) return false;
    var schijf = torens[i][torens[i].length - 1];
    if (torens[j].length && torens[j][torens[j].length - 1] < schijf) return false;
    torens[i].pop(); torens[j].push(schijf); return true;
  }
  function klik(i) {
    if (klaar) return;
    if (keuze === -1) { if (torens[i].length) keuze = i; }
    else if (keuze === i) keuze = -1;
    else { if (verplaats(keuze, i)) { zetten++; Speelhal.bezig(zetten); } keuze = -1; }
    teken(); controleer();
  }
  function controleer() {
    if (torens[2].length !== AANTAL) return;
    klaar = true; meld.textContent = "De hele stapel staat op de derde paal! (" + zetten + " zetten)";
    Speelhal.klaar({ score: Math.max(1, 500 - zetten), zetten: zetten, gewonnen: true, detail: zetten + " zetten" });
  }
  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, doek.width, doek.height);
    stift.fillStyle = "#1b1f2a"; stift.fillRect(40, 288, 520, 8);
    var kleuren = ["#e03b3b", "#e08b3b", "#e0c93b", "#3bbf6a", "#2563eb", "#7c3aed", "#0e7490"];
    for (var i = 0; i < 3; i++) {
      stift.fillStyle = "#6b7280"; stift.fillRect(PALEN[i] - 4, 70, 8, 218);
      if (keuze === i) { stift.fillStyle = "#fde68a"; stift.fillRect(PALEN[i] - 50, 68, 100, 8); }
      for (var k = 0; k < torens[i].length; k++) {
        var schijf = torens[i][k], breed = 36 + schijf * 16;
        var y = 282 - k * 26;
        stift.fillStyle = kleuren[(schijf - 1) % kleuren.length];
        stift.beginPath();
        if (stift.roundRect) stift.roundRect(PALEN[i] - breed / 2, y - 22, breed, 22, 5);
        else stift.rect(PALEN[i] - breed / 2, y - 22, breed, 22);
        stift.fill();
      }
    }
  }
  doek.addEventListener("click", function (e) {
    var r = doek.getBoundingClientRect();
    var x = (e.clientX - r.left) * (doek.width / r.width);
    if (x < 205) klik(0); else if (x < 395) klik(1); else klik(2);
  });
  window.spelOpnieuw = nieuw; nieuw();
})();