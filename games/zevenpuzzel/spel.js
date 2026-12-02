// Zevenpuzzel: schuif de zeven stukken naar hun plek tot de volgorde klopt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var K = 4, Rg = 2, CEL = 96;
  var doek = document.createElement("canvas");
  doek.width = K * CEL; doek.height = Rg * CEL;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var meld = document.createElement("p");
  meld.className = "klad";
  meld.textContent = "Klik een stukje naast het lege vak om het te verschuiven.";
  vlak.appendChild(meld);

  var tegels, klaar, zetten;

  function nieuw() {
    tegels = [1, 2, 3, 4, 5, 6, 7, 0];
    zetten = 0; klaar = false;
    var budget = 120;
    while (budget-- > 0) {
      var leeg = tegels.indexOf(0);
      var x = leeg % K, y = Math.floor(leeg / K);
      var opties = [];
      if (x > 0) opties.push(leeg - 1);
      if (x < K - 1) opties.push(leeg + 1);
      if (y > 0) opties.push(leeg - K);
      if (y < Rg - 1) opties.push(leeg + K);
      var k = opties[Math.floor(Math.random() * opties.length)];
      var t = tegels[leeg]; tegels[leeg] = tegels[k]; tegels[k] = t;
    }
    if (opgelost()) { var t2 = tegels[0]; tegels[0] = tegels[1]; tegels[1] = t2; }
    Speelhal.bezig(0);
    teken();
  }

  function opgelost() {
    for (var i = 0; i < 7; i++) if (tegels[i] !== i + 1) return false;
    return tegels[7] === 0;
  }

  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, doek.width, doek.height);
    for (var i = 0; i < K * Rg; i++) {
      var x = (i % K) * CEL, y = Math.floor(i / K) * CEL;
      if (tegels[i] === 0) {
        stift.fillStyle = "#e6e8f0"; stift.fillRect(x + 4, y + 4, CEL - 8, CEL - 8);
        continue;
      }
      stift.fillStyle = "#2563eb";
      stift.fillRect(x + 5, y + 5, CEL - 10, CEL - 10);
      stift.fillStyle = "#ffffff"; stift.font = "bold 40px system-ui, sans-serif";
      stift.textAlign = "center"; stift.textBaseline = "middle";
      stift.fillText(tegels[i], x + CEL / 2, y + CEL / 2);
      stift.textAlign = "left"; stift.textBaseline = "alphabetic";
    }
    stift.fillStyle = "#1b1f2a"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Zetten " + zetten, 16, 30);
  }

  function klik(i) {
    if (klaar || i < 0) return;
    var leeg = tegels.indexOf(0);
    var x = i % K, y = Math.floor(i / K), lx = leeg % K, ly = Math.floor(leeg / K);
    if (Math.abs(x - lx) + Math.abs(y - ly) !== 1) return;
    var t = tegels[i]; tegels[i] = tegels[leeg]; tegels[leeg] = t;
    zetten++;
    Speelhal.bezig(0);
    teken();
    if (opgelost()) {
      klaar = true;
      Speelhal.klaar({ score: 0, zetten: zetten, gewonnen: true, detail: "puzzel gelegd in " + zetten + " zetten" });
    }
  }

  function cel(e) {
    var r = doek.getBoundingClientRect();
    var cx = ((e.touches ? e.touches[0].clientX : e.clientX) - r.left) * (doek.width / r.width);
    var cy = ((e.touches ? e.touches[0].clientY : e.clientY) - r.top) * (doek.height / r.height);
    var x = Math.floor(cx / CEL), y = Math.floor(cy / CEL);
    if (x < 0 || y < 0 || x >= K || y >= Rg) return -1;
    return y * K + x;
  }
  doek.addEventListener("click", function (e) { klik(cel(e)); });
  doek.addEventListener("touchstart", function (e) { klik(cel(e)); e.preventDefault(); }, { passive: false });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
