
// Tijdpuzzel: lees de klok en kies het juiste tijdstip.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 220; doek.height = 220;
  var stift = doek.getContext("2d");
  var vraag, opties, ronde, score, klaarVlag, uur, minuut;
  var klad = document.createElement("p"); klad.className = "klad";
  klad.textContent = "Welke tijd wijst de klok aan?";
  var rij = document.createElement("p"); rij.className = "grid";
  rij.style.gridTemplateColumns = "repeat(2, 1fr)";
  rij.style.gap = "8px";
  vlak.appendChild(klad); vlak.appendChild(doek); vlak.appendChild(rij);

  function tekenKlok(h, m) {
    stift.fillStyle = "#fff"; stift.fillRect(0, 0, 220, 220);
    stift.strokeStyle = "#1b1f2a"; stift.lineWidth = 4;
    stift.beginPath(); stift.arc(110, 110, 100, 0, Math.PI * 2); stift.stroke();
    for (var i = 0; i < 12; i++) {
      var a = i / 12 * Math.PI * 2;
      stift.beginPath();
      stift.moveTo(110 + Math.sin(a) * 88, 110 - Math.cos(a) * 88);
      stift.lineTo(110 + Math.sin(a) * 98, 110 - Math.cos(a) * 98);
      stift.stroke();
    }
    var ah = (h % 12) / 12 * Math.PI * 2 + m / 60 / 12 * Math.PI * 2;
    var am = m / 60 * Math.PI * 2;
    stift.strokeStyle = "#2563eb"; stift.lineWidth = 7;
    stift.beginPath(); stift.moveTo(110, 110); stift.lineTo(110 + Math.sin(ah) * 52, 110 - Math.cos(ah) * 52); stift.stroke();
    stift.strokeStyle = "#e03b3b"; stift.lineWidth = 4;
    stift.beginPath(); stift.moveTo(110, 110); stift.lineTo(110 + Math.sin(am) * 82, 110 - Math.cos(am) * 82); stift.stroke();
    stift.fillStyle = "#1b1f2a"; stift.beginPath(); stift.arc(110, 110, 6, 0, Math.PI * 2); stift.fill();
  }

  function fmt(h, m) { return h + ":" + (m < 10 ? "0" : "") + m; }

  function nieuweVraag() {
    uur = Math.floor(Math.random() * 12);
    if (uur === 0) uur = 12;
    minuut = [0, 15, 30, 45][Math.floor(Math.random() * 4)];
    tekenKlok(uur, minuut);
    var goed = fmt(uur, minuut);
    var set = {};
    set[goed] = true;
    while (Object.keys(set).length < 4) {
      var h2 = Math.floor(Math.random() * 12) + 1;
      var m2 = [0, 15, 30, 45][Math.floor(Math.random() * 4)];
      set[fmt(h2, m2)] = true;
    }
    opties = Object.keys(set).sort(function () { return Math.random() - 0.5; });
  }

  function nieuw() {
    ronde = 0; score = 0; klaarVlag = false;
    Speelhal.bezig(0);
    nieuweVraag();
    teken();
  }

  function kies(t) {
    if (klaarVlag) return;
    ronde++;
    if (t === fmt(uur, minuut)) { score++; Speelhal.bezig(score); }
    if (ronde >= 10) {
      klaarVlag = true;
      Speelhal.klaar({ score: score, zetten: ronde, gewonnen: score >= 6, detail: score + " van 10 klokken goed" });
      return;
    }
    nieuweVraag();
    teken();
  }

  function teken() {
    rij.innerHTML = "";
    opties.forEach(function (t) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein"; b.textContent = t;
      b.addEventListener("click", function () { kies(t); });
      rij.appendChild(b);
    });
    klad.textContent = "Klok " + (ronde + 1) + " van 10 - score " + score;
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key;
    if (k >= "1" && k <= "4") { var i = Number(k) - 1; if (opties[i]) kies(opties[i]); }
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
