// Kernreactor: draai de knoppen en houd de drie meters in het groen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Klik op een meter of druk op 1, 2, 3 om de meter terug naar het midden te draaien.";
  vlak.appendChild(klad);

  var meters, klaar, tik, beginTijd, gesloopt, veiligTijd;
  var DOEL = 25, ONDER = 12, BOVEN = 88;
  var X = [130, 320, 510];

  function nieuw() {
    meters = [
      { v: 30, drift: 0.6, naam: "A" },
      { v: 50, drift: -0.7, naam: "B" },
      { v: 70, drift: 0.5, naam: "C" }
    ];
    klaar = false; tik = 0; beginTijd = Date.now(); veiligTijd = 0;
    Speelhal.bezig(0);
    lus();
  }

  function draai(i) {
    if (klaar || !meters[i]) return;
    var m = meters[i];
    m.v += (50 - m.v) * 0.42;
    if (m.v < 0) m.v = 0;
    if (m.v > 100) m.v = 100;
    m.drift = (Math.random() - 0.5) * 1.4;
  }

  function teken() {
    stift.fillStyle = "#0b1020"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#f8fafc"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Houd alles in het groen: " + veiligTijd.toFixed(1) + " / " + DOEL + " s", 20, 32);
    meters.forEach(function (m, i) {
      var x = X[i], top = 70, h = 300;
      // buis
      stift.fillStyle = "#1e293b"; stift.fillRect(x - 26, top, 52, h);
      // groene zone
      stift.fillStyle = "#14532d";
      stift.fillRect(x - 26, top + h * (1 - BOVEN / 100), 52, h * (BOVEN - ONDER) / 100);
      // niveau
      var gevuld = h * (1 - m.v / 100);
      stift.fillStyle = m.v > ONDER && m.v < BOVEN ? "#22c55e" : "#ef4444";
      stift.fillRect(x - 22, top + gevuld, 44, h - gevuld);
      // knop
      stift.fillStyle = "#94a3b8";
      stift.beginPath(); stift.arc(x, top + h + 30, 18, 0, Math.PI * 2); stift.fill();
      stift.fillStyle = "#111827"; stift.font = "bold 16px system-ui, sans-serif";
      stift.textAlign = "center"; stift.fillText(m.naam, x, top + h + 36); stift.textAlign = "left";
    });
  }

  function lus() {
    if (klaar) return;
    tik++;
    var allesGoed = true;
    meters.forEach(function (m) {
      m.v += m.drift + (Math.random() - 0.5) * 1.6;
      if (m.v < 0) { m.v = 0; m.drift = Math.abs(m.drift); }
      if (m.v > 100) { m.v = 100; m.drift = -Math.abs(m.drift); }
      if (m.v <= ONDER || m.v >= BOVEN) allesGoed = false;
      if (m.v <= 4 || m.v >= 96) gesloopt = true;
    });
    if (gesloopt) {
      klaar = true;
      Speelhal.klaar({ score: Math.round(veiligTijd * 10), tijdMs: Date.now() - beginTijd, gewonnen: false, detail: "reactor gesmolten" });
      return;
    }
    if (allesGoed) veiligTijd += 1 / 60;
    Speelhal.bezig(Math.round(veiligTijd * 10));
    if (veiligTijd >= DOEL) {
      klaar = true;
      Speelhal.klaar({ score: 500, tijdMs: Date.now() - beginTijd, gewonnen: true, detail: "reactor stabiel gehouden" });
      return;
    }
    teken();
    requestAnimationFrame(lus);
  }

  doek.addEventListener("click", function (e) {
    var r = doek.getBoundingClientRect();
    var cx = (e.clientX - r.left) * (B / r.width);
    for (var i = 0; i < X.length; i++) if (Math.abs(cx - X[i]) < 70) { draai(i); return; }
    draai(1);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "1") draai(0);
    else if (e.key === "2") draai(1);
    else if (e.key === "3") draai(2);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
