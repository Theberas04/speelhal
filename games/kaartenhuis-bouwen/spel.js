// Kaartenhuis bouwen: hoe hoog kom je voordat het instort?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 460; doek.height = 360;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var bediening = document.createElement("p"); bediening.className = "klad"; vlak.appendChild(bediening);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var verdieping, kaarten, klaar;

  function nieuw() { verdieping = 0; kaarten = 0; klaar = false; klad.textContent = "Klik Kaart erbij. Elke verdieping kost twee kaarten en wordt riskanter.";
    Speelhal.bezig(0); teken(); }
  function bouw() {
    if (klaar) return;
    kaarten++;
    if (kaarten < 2) { klad.textContent = "Eerste kaart van verdieping " + (verdieping + 1) + " staat."; teken(); return; }
    kaarten = 0; verdieping++;
    Speelhal.bezig(verdieping * 10);
    if (Math.random() < verdieping * 0.05) {
      klaar = true;
      klad.textContent = "Het huis stort in op verdieping " + verdieping + "!";
      Speelhal.klaar({ score: verdieping - 1, gewonnen: false, detail: verdieping - 1 + " verdiepingen" });
      teken(); return;
    }
    if (verdieping >= 12) {
      klaar = true;
      klad.textContent = "Twaalf verdiepingen, het huis staat!";
      Speelhal.klaar({ score: verdieping, gewonnen: true, detail: "twaalf verdiepingen" });
      teken(); return;
    }
    klad.textContent = "Verdieping " + verdieping + " staat. Nog " + (12 - verdieping) + " te gaan.";
    teken();
  }
  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, 460, 360);
    var basis = 330, h = 26;
    for (var f = 0; f < verdieping; f++) {
      var w = 120 - f * 7, y = basis - f * h;
      stift.strokeStyle = "#8a6a3a"; stift.lineWidth = 5;
      stift.beginPath(); stift.moveTo(230 - w / 2, y); stift.lineTo(230, y - h); stift.lineTo(230 + w / 2, y); stift.stroke();
      stift.beginPath(); stift.moveTo(230 - w / 2, y); stift.lineTo(230 + w / 2, y); stift.stroke();
    }
    stift.fillStyle = "#1b1f2a"; stift.font = "700 16px system-ui";
    stift.fillText("Verdiepingen " + verdieping, 14, 26);
  }
  var b = document.createElement("button");
  b.type = "button"; b.className = "knopje klein"; b.textContent = "Kaart erbij";
  b.addEventListener("click", bouw);
  bediening.appendChild(b);
  window.spelOpnieuw = nieuw; nieuw();
})();