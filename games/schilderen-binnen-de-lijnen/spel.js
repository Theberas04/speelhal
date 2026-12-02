// Schilderen binnen de lijnen: kleur precies binnen de rand.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 360, G = 10, CEL = B / G;
  var doek = document.createElement("canvas"); doek.width = B; doek.height = B;
  var stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad";
  vlak.appendChild(doek); vlak.appendChild(klad);
  var gekleurd, binnen, buiten, klaar, score, totaalBinnen;

  function isBinnen(r, c) {
    var cx = c * CEL + CEL / 2 - B / 2, cy = r * CEL + CEL / 2 - B / 2;
    return cx * cx + cy * cy < (B * 0.36) * (B * 0.36);
  }
  function telBinnen() {
    var n = 0;
    for (var r = 0; r < G; r++) for (var c = 0; c < G; c++) if (isBinnen(r, c)) n += 1;
    return n;
  }
  function nieuw() {
    gekleurd = {}; binnen = 0; buiten = 0; klaar = false; score = 0;
    totaalBinnen = telBinnen();
    klad.textContent = "Tik de vakjes binnen de cirkel. Buiten de rand kost punten.";
    Speelhal.bezig(0);
    teken();
  }
  function klik(e) {
    if (klaar) return;
    var rect = doek.getBoundingClientRect();
    var x = (e.clientX - rect.left) * B / rect.width, y = (e.clientY - rect.top) * B / rect.height;
    var c = Math.floor(x / CEL), r = Math.floor(y / CEL);
    if (c < 0 || r < 0 || c >= G || r >= G) return;
    var k = r + "," + c;
    if (gekleurd[k]) return;
    if (isBinnen(r, c)) {
      gekleurd[k] = "binnen"; binnen += 1; score += 10;
      klad.textContent = "Mooi binnen de lijn! " + binnen + " van " + totaalBinnen + ".";
    } else {
      gekleurd[k] = "buiten"; buiten += 1; score = Math.max(0, score - 5);
      klad.textContent = "Dat was buiten de rand.";
    }
    Speelhal.bezig(score);
    teken();
    if (binnen >= totaalBinnen) einde();
  }
  function einde() {
    klaar = true;
    klad.textContent = "Klaar! Binnen: " + binnen + ", buiten: " + buiten + ".";
    Speelhal.klaar({ score: score, gewonnen: buiten === 0, detail: buiten === 0 ? "perfect binnen de lijnen" : buiten + " keer buiten de lijn" });
  }
  function teken() {
    stift.fillStyle = "#fff"; stift.fillRect(0, 0, B, B);
    for (var k in gekleurd) {
      var p = k.split(","), r = +p[0], c = +p[1];
      stift.fillStyle = gekleurd[k] === "binnen" ? "#2563eb" : "#e39aa0";
      stift.fillRect(c * CEL, r * CEL, CEL, CEL);
    }
    stift.strokeStyle = "#1b1f2a"; stift.lineWidth = 3;
    stift.beginPath(); stift.arc(B / 2, B / 2, B * 0.36, 0, Math.PI * 2); stift.stroke();
  }
  doek.addEventListener("click", klik);
  window.spelOpnieuw = nieuw;
  nieuw();
})();
