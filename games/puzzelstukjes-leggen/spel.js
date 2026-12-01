// Puzzelstukjes leggen: ruil de stukken tot het plaatje klopt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 3, GROOT = 84, KANT = N * GROOT;
  var plaat = document.createElement("canvas");
  plaat.width = plaat.height = KANT;
  var kader = plaat.getContext("2d");
  var doek = document.createElement("canvas");
  doek.width = doek.height = KANT;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var meld = document.createElement("p"); meld.className = "klad";
  vlak.appendChild(meld);
  var volgorde, keuze, zetten, klaar;

  function tekenPlaat() {
    var g = kader;
    g.fillStyle = "#bfe3ff"; g.fillRect(0, 0, KANT, KANT);
    g.fillStyle = "#ffe066"; g.beginPath(); g.arc(KANT - 40, 42, 26, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#8fd18a"; g.fillRect(0, KANT - 90, KANT, 90);
    g.fillStyle = "#5aa85a"; g.beginPath(); g.moveTo(0, KANT - 90); g.lineTo(KANT, KANT - 90); g.lineTo(KANT, KANT); g.lineTo(0, KANT); g.fill();
    g.fillStyle = "#f2a35e"; g.fillRect(48, KANT - 150, 90, 60);
    g.fillStyle = "#c0392b"; g.beginPath(); g.moveTo(40, KANT - 150); g.lineTo(93, KANT - 190); g.lineTo(146, KANT - 150); g.fill();
    g.fillStyle = "#6b4f2a"; g.fillRect(KANT - 120, KANT - 120, 16, 40);
    g.fillStyle = "#3f9e46"; g.beginPath(); g.arc(KANT - 112, KANT - 130, 30, 0, Math.PI * 2); g.fill();
  }

  function nieuw() {
    tekenPlaat();
    volgorde = [];
    for (var i = 0; i < N * N; i++) volgorde.push(i);
    var poging = 0;
    do {
      volgorde.sort(function () { return Math.random() - 0.5; });
      poging++;
    } while (opgelost() && poging < 30);
    keuze = -1; zetten = 0; klaar = false;
    meld.textContent = "Klik twee stukken om ze van plek te ruilen.";
    Speelhal.bezig(0); teken();
  }

  function opgelost() {
    for (var i = 0; i < N * N; i++) if (volgorde[i] !== i) return false;
    return true;
  }

  function teken() {
    for (var p = 0; p < N * N; p++) {
      var stuk = volgorde[p];
      var px = (p % N) * GROOT, py = Math.floor(p / N) * GROOT;
      var sx = (stuk % N) * GROOT, sy = Math.floor(stuk / N) * GROOT;
      stift.drawImage(plaat, sx, sy, GROOT, GROOT, px, py, GROOT, GROOT);
      stift.strokeStyle = "#ffffff"; stift.lineWidth = 3; stift.strokeRect(px, py, GROOT, GROOT);
      if (keuze === p) { stift.strokeStyle = "#f0b400"; stift.lineWidth = 5; stift.strokeRect(px + 3, py + 3, GROOT - 6, GROOT - 6); }
    }
  }

  function klik(p) {
    if (klaar) return;
    if (keuze === -1) { keuze = p; }
    else if (keuze === p) { keuze = -1; }
    else {
      var t = volgorde[keuze]; volgorde[keuze] = volgorde[p]; volgorde[p] = t;
      zetten++; keuze = -1; Speelhal.bezig(zetten);
      if (opgelost()) {
        klaar = true; meld.textContent = "Het plaatje is compleet! (" + zetten + " ruilen)";
        Speelhal.klaar({ score: 0, zetten: zetten, gewonnen: true, detail: zetten + " ruilen" });
      }
    }
    teken();
  }

  doek.addEventListener("click", function (e) {
    var r = doek.getBoundingClientRect();
    var x = Math.floor((e.clientX - r.left) * (KANT / r.width) / GROOT);
    var y = Math.floor((e.clientY - r.top) * (KANT / r.height) / GROOT);
    if (x >= 0 && y >= 0 && x < N && y < N) klik(y * N + x);
  });

  window.spelOpnieuw = nieuw; nieuw();
})();
