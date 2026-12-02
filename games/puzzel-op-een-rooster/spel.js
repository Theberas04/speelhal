// Puzzel op een rooster: teken het voorbeeld na op het lege rooster.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 6, CEL = 54;
  var doek = document.createElement("canvas");
  doek.width = N * CEL * 2 + 90; doek.height = N * CEL + 60;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var meld = document.createElement("p");
  meld.className = "klad";
  meld.textContent = "Klik de vakjes aan die in het voorbeeld gevuld zijn.";
  vlak.appendChild(meld);

  var voorbeeld, mijn, klaar, kliks;
  var OX = N * CEL + 70, OY = 46;

  function nieuw() {
    voorbeeld = [];
    for (var i = 0; i < N * N; i++) voorbeeld.push(Math.random() < 0.42 ? 1 : 0);
    if (voorbeeld.every(function (v) { return !v; })) voorbeeld[Math.floor(Math.random() * N * N)] = 1;
    mijn = [];
    for (var j = 0; j < N * N; j++) mijn.push(0);
    klaar = false; kliks = 0;
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, doek.width, doek.height);
    stift.fillStyle = "#1b1f2a"; stift.font = "bold 16px system-ui, sans-serif";
    stift.fillText("Voorbeeld", 16, 28);
    stift.fillText("Jouw rooster", OX, 28);
    for (var i = 0; i < N * N; i++) {
      var x = (i % N) * CEL, y = Math.floor(i / N) * CEL + OY;
      stift.fillStyle = voorbeeld[i] ? "#1b1f2a" : "#ffffff";
      stift.fillRect(x + 1, y + 1, CEL - 2, CEL - 2);
      stift.strokeStyle = "#e6e8f0"; stift.strokeRect(x + 1, y + 1, CEL - 2, CEL - 2);
      var mx = OX + (i % N) * CEL;
      stift.fillStyle = mijn[i] ? "#2563eb" : "#ffffff";
      stift.fillRect(mx + 1, y + 1, CEL - 2, CEL - 2);
      stift.strokeStyle = "#cbd5e1"; stift.strokeRect(mx + 1, y + 1, CEL - 2, CEL - 2);
    }
  }

  function klik(e) {
    if (klaar) return;
    var r = doek.getBoundingClientRect();
    var cx = ((e.touches ? e.touches[0].clientX : e.clientX) - r.left) * (doek.width / r.width);
    var cy = ((e.touches ? e.touches[0].clientY : e.clientY) - r.top) * (doek.height / r.height);
    if (cx < OX || cy < OY) return;
    var x = Math.floor((cx - OX) / CEL), y = Math.floor((cy - OY) / CEL);
    if (x < 0 || y < 0 || x >= N || y >= N) return;
    var i = y * N + x;
    mijn[i] = 1 - mijn[i];
    kliks++;
    var goed = 0;
    for (var k = 0; k < N * N; k++) if (mijn[k] === voorbeeld[k]) goed++;
    Speelhal.bezig(goed);
    teken();
    if (goed === N * N) {
      klaar = true;
      Speelhal.klaar({ score: 100, zetten: kliks, gewonnen: true, detail: "nagetekend in " + kliks + " klikken" });
    }
  }

  doek.addEventListener("click", klik);
  doek.addEventListener("touchstart", function (e) { klik(e); e.preventDefault(); }, { passive: false });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
