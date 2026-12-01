// Tunnelrace: stuur door de draaiende tunnel en mis geen opening.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 460, Ho = 440, cx = W / 2, cy = Ho / 2;
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = Ho;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var hoek, ringen, score, loop, klaar, begin, links, rechts, snelheid;

  var MARGE = 0.95, DOEL = 20;

  function nieuw() {
    hoek = -Math.PI / 2; ringen = []; score = 0; klaar = false; begin = Date.now();
    links = false; rechts = false; snelheid = 0.035;
    for (var i = 0; i < 10; i++) ringen.push({ z: 0.6 + i * 0.42, hoek: Math.random() * Math.PI * 2 });
    Speelhal.bezig(0);
    teken();
    clearInterval(loop);
    loop = setInterval(stap, 33);
  }

  function stap() {
    if (klaar) return;
    if (links) hoek -= 0.07;
    if (rechts) hoek += 0.07;
    ringen.forEach(function (r) { r.z -= snelheid; });
    for (var i = 0; i < ringen.length; i++) {
      var r = ringen[i];
      if (r.z <= 0) {
        var d = Math.abs(((hoek - r.hoek + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
        if (d > MARGE) return einde(false);
        score++;
        Speelhal.bezig(score);
        ringen.splice(i, 1);
        i--;
      }
    }
    var verste = ringen.reduce(function (m, r) { return Math.max(m, r.z); }, 0);
    if (verste < 4.6) ringen.push({ z: verste + 0.6 + Math.random() * 0.3, hoek: Math.random() * Math.PI * 2 });
    if (score >= DOEL) return einde(true);
    if (snelheid < 0.06) snelheid += 0.0002;
    teken();
  }

  function einde(gewonnen) {
    klaar = true;
    clearInterval(loop);
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, zetten: score, gewonnen: gewonnen,
      detail: gewonnen ? "door de tunnel" : "tegen de wand" });
  }

  function teken() {
    stift.fillStyle = "#050816";
    stift.fillRect(0, 0, W, Ho);
    ringen.slice().sort(function (a, b) { return b.z - a.z; }).forEach(function (r) {
      var s = 0.3 / (r.z + 0.3);
      var straal = 230 * s;
      stift.lineWidth = Math.max(2, 26 * s);
      stift.strokeStyle = "#38bdf8";
      stift.beginPath();
      stift.arc(cx, cy, Math.max(3, straal), r.hoek + MARGE, r.hoek + Math.PI * 2 - MARGE);
      stift.stroke();
      stift.strokeStyle = "#1d4ed8";
      stift.beginPath();
      stift.arc(cx, cy, Math.max(2, straal), 0, Math.PI * 2);
      stift.stroke();
    });
    var px = cx + Math.cos(hoek) * 60, py = cy + Math.sin(hoek) * 60;
    stift.fillStyle = "#facc15";
    stift.beginPath(); stift.arc(px, py, 10, 0, Math.PI * 2); stift.fill();
    stift.strokeStyle = "#fde68a";
    stift.beginPath(); stift.arc(cx, cy, 60, hoek - 0.4, hoek + 0.4); stift.stroke();
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowleft" || k === "a") links = true;
    if (k === "arrowright" || k === "d") rechts = true;
  });
  document.addEventListener("keyup", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowleft" || k === "a") links = false;
    if (k === "arrowright" || k === "d") rechts = false;
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
