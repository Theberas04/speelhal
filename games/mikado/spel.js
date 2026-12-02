// Mikado: trek een stokje los zonder een ander te raken.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 520; doek.height = 380;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var KLEUR = ["#2563eb", "#c0272d", "#0f9d58", "#d4a017", "#7c3aed", "#0e7490"];
  var stokken, mis, klaar, AANTAL = 22;

  function nieuw() {
    stokken = [];
    for (var i = 0; i < AANTAL; i++) {
      var cx = 90 + Math.random() * 340, cy = 70 + Math.random() * 240;
      var hoek = Math.random() * Math.PI, half = 34 + Math.random() * 46;
      stokken.push({ x1: cx - Math.cos(hoek) * half, y1: cy - Math.sin(hoek) * half,
        x2: cx + Math.cos(hoek) * half, y2: cy + Math.sin(hoek) * half, k: i % KLEUR.length, weg: false });
    }
    mis = 0; klaar = false;
    klad.textContent = "Klik op een stokje dat nergens onder ligt. Drie keer raken is af.";
    Speelhal.bezig(0); teken();
  }
  function tel() { return stokken.filter(function (s) { return !s.weg; }).length; }
  function afstand(s, px, py) {
    var dx = s.x2 - s.x1, dy = s.y2 - s.y1, len2 = dx * dx + dy * dy;
    var t = len2 ? ((px - s.x1) * dx + (py - s.y1) * dy) / len2 : 0;
    t = Math.max(0, Math.min(1, t));
    var nx = s.x1 + t * dx, ny = s.y1 + t * dy;
    return Math.hypot(px - nx, py - ny);
  }
  function klik(px, py) {
    if (klaar) return;
    var op = [], i;
    for (i = 0; i < stokken.length; i++) if (!stokken[i].weg && afstand(stokken[i], px, py) < 7) op.push(i);
    if (!op.length) return;
    if (op.length === 1) {
      stokken[op[0]].weg = true;
      Speelhal.bezig(AANTAL - tel());
      klad.textContent = "Gepakt! Nog " + tel() + " stokjes.";
      if (tel() === 0) einde(true);
    } else {
      mis++;
      klad.textContent = "Bewogen! Je raakte " + op.length + " stokjes. Fouten: " + mis + "/3.";
      if (mis >= 3) einde(false);
    }
    teken();
  }
  function einde(gewonnen) {
    klaar = true;
    var gepakt = AANTAL - tel();
    klad.textContent = gewonnen ? "Alles gepakt, knap werk!" : "Drie fouten; het spel is uit.";
    Speelhal.klaar({ score: gepakt, gewonnen: gewonnen, detail: gepakt + " van " + AANTAL + " stokjes" });
    teken();
  }
  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, 520, 380);
    stokken.forEach(function (s) {
      if (s.weg) return;
      stift.strokeStyle = KLEUR[s.k]; stift.lineWidth = 5; stift.lineCap = "round";
      stift.beginPath(); stift.moveTo(s.x1, s.y1); stift.lineTo(s.x2, s.y2); stift.stroke();
    });
    stift.fillStyle = "#1b1f2a"; stift.font = "700 16px system-ui";
    stift.fillText("Gepakt " + (AANTAL - tel()) + "   fouten " + mis + "/3", 14, 26);
  }
  doek.addEventListener("click", function (e) {
    var r = doek.getBoundingClientRect();
    klik((e.clientX - r.left) * doek.width / r.width, (e.clientY - r.top) * doek.height / r.height);
  });
  window.spelOpnieuw = nieuw; nieuw();
})();