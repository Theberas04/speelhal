
// Vormen tellen: hoeveel driehoeken zie je in de figuur?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 360; doek.height = 260;
  var stift = doek.getContext("2d");
  var ronde, score, klaarVlag, juist;
  var klad = document.createElement("p"); klad.className = "klad";
  var rij = document.createElement("p"); rij.className = "grid";
  rij.style.gridTemplateColumns = "repeat(3, 1fr)"; rij.style.gap = "8px";
  vlak.appendChild(klad); vlak.appendChild(doek); vlak.appendChild(rij);

  function driehoek(cx, cy, r, kleur) {
    stift.fillStyle = kleur; stift.beginPath();
    for (var i = 0; i < 3; i++) {
      var a = -Math.PI / 2 + i / 3 * Math.PI * 2;
      var x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
      if (i === 0) stift.moveTo(x, y); else stift.lineTo(x, y);
    }
    stift.closePath(); stift.fill();
  }
  function vierkant(cx, cy, r, kleur) { stift.fillStyle = kleur; stift.fillRect(cx - r, cy - r, r * 2, r * 2); }
  function cirkel(cx, cy, r, kleur) { stift.fillStyle = kleur; stift.beginPath(); stift.arc(cx, cy, r, 0, Math.PI * 2); stift.fill(); }

  function tekening() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, 360, 260);
    var nD = 2 + Math.floor(Math.random() * 4);
    var nV = 1 + Math.floor(Math.random() * 3);
    var nC = 1 + Math.floor(Math.random() * 3);
    var soorten = [];
    for (var i = 0; i < nD; i++) soorten.push("d");
    for (var j = 0; j < nV; j++) soorten.push("v");
    for (var k = 0; k < nC; k++) soorten.push("c");
    soorten.sort(function () { return Math.random() - 0.5; });
    soorten.forEach(function (s) {
      var cx = 40 + Math.random() * 280, cy = 40 + Math.random() * 180;
      if (s === "d") driehoek(cx, cy, 26, "#e08b3b");
      else if (s === "v") vierkant(cx, cy, 22, "#3b7ee0");
      else cirkel(cx, cy, 20, "#3bb56b");
    });
    return nD;
  }

  function nieuweVraag() {
    juist = tekening();
    klad.textContent = "Hoeveel driehoeken zie je? (ronde " + (ronde + 1) + " van 5, score " + score + ")";
    var set = {}; set[juist] = true;
    while (Object.keys(set).length < 3) set[Math.max(1, juist + (Math.floor(Math.random() * 5) - 2))] = true;
    var opties = Object.keys(set).sort(function () { return Math.random() - 0.5; });
    rij.innerHTML = "";
    opties.forEach(function (t) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein"; b.textContent = t;
      b.addEventListener("click", function () { kies(Number(t)); });
      rij.appendChild(b);
    });
  }

  function kies(n) {
    if (klaarVlag) return;
    ronde++;
    if (n === juist) { score += 10; Speelhal.bezig(score); }
    if (ronde >= 5) {
      klaarVlag = true;
      Speelhal.klaar({ score: score, zetten: ronde, gewonnen: score >= 30, detail: score + " punten in 5 rondes" });
      return;
    }
    nieuweVraag();
  }

  function nieuw() { ronde = 0; score = 0; klaarVlag = false; Speelhal.bezig(0); nieuweVraag(); }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
