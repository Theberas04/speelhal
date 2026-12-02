// Galgje met hints: geld: raad het woord letter voor letter.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");

  var WOORDEN = ["salaris", "betalen", "geldautomaat", "sparen", "korting", "kapitaal"], HINTS = true;
  var idx = 0, woord = "", geraden = [], fout = 0, klaar = false, gewonnen = 0;
  var MAX = 6;
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  uitleg.textContent = "Klik letters. Zes fouten en het is voorbij.";
  var hintvak = document.createElement("p");
  hintvak.className = "klein";
  var woordvak = document.createElement("p");
  woordvak.style.cssText = "font-size:1.8rem;letter-spacing:6px;font-weight:700;margin:14px 0;";
  var galg = document.createElement("canvas");
  galg.width = 160; galg.height = 160;
  galg.style.cssText = "max-width:160px;display:block;margin:0 auto;";
  var letters = document.createElement("div");
  letters.className = "row";
  letters.style.cssText = "max-width:520px;margin:12px auto;";
  var melding = document.createElement("p");
  melding.className = "klein";
  vlak.appendChild(uitleg); vlak.appendChild(galg); vlak.appendChild(woordvak); vlak.appendChild(hintvak); vlak.appendChild(letters); vlak.appendChild(melding);

  function nieuw() {
    idx = 0; gewonnen = 0; klaar = false;
    Speelhal.bezig(0);
    laad();
  }
  function laad() {
    woord = WOORDEN[idx]; geraden = []; fout = 0; melding.textContent = "";
    hintvak.textContent = HINTS ? "Hint: themawoord met " + woord.length + " letters." : "";
    toetsen(); teken();
  }
  function toetsen() {
    letters.innerHTML = "";
    "abcdefghijklmnopqrstuvwxyz".split("").forEach(function (l) {
      var b = document.createElement("button");
      b.className = "knopje"; b.textContent = l.toUpperCase();
      b.style.cssText = "width:34px;height:38px;padding:0;font-size:0.9rem;";
      b.dataset.l = l;
      b.addEventListener("click", function () { raad(l, b); });
      letters.appendChild(b);
    });
  }
  function raad(l, b) {
    if (klaar || b.disabled) return;
    b.disabled = true;
    if (woord.indexOf(l) >= 0) { geraden.push(l); }
    else { fout++; b.style.background = "#fecaca"; if (HINTS && fout === 3) { var ontbreek = "abcdefghijklmnopqrstuvwxyz".split("").filter(function (x) { return woord.indexOf(x) >= 0 && geraden.indexOf(x) < 0; }); if (ontbreek.length) { geraden.push(ontbreek[0]); melding.textContent = "Hint: de letter " + ontbreek[0].toUpperCase() + " zit erin."; } } }
    teken();
    var gewenst = woord.split("").filter(function (c, i) { return woord.indexOf(c) === i; });
    var alles = gewenst.every(function (c) { return geraden.indexOf(c) >= 0; });
    if (alles) {
      gewonnen++; Speelhal.bezig(gewonnen); melding.style.color = "#0f9d58"; melding.textContent = "Gewonnen!";
      idx++;
      if (idx >= WOORDEN.length) { klaar = true; Speelhal.klaar({ score: gewonnen, zetten: gewonnen, gewonnen: true, detail: gewonnen + " van " + WOORDEN.length + " geraden" }); }
      else setTimeout(laad, 700);
    } else if (fout >= MAX) {
      melding.style.color = "#c0272d"; melding.textContent = "Helaas, het woord was " + woord + ".";
      klaar = true; Speelhal.klaar({ score: gewonnen, zetten: gewonnen, gewonnen: false, detail: "af na " + gewonnen + " woord(en)" });
    }
  }
  function teken() {
    var c = galg.getContext("2d");
    c.clearRect(0, 0, 160, 160);
    c.strokeStyle = "#334155"; c.lineWidth = 4;
    c.beginPath(); c.moveTo(20, 150); c.lineTo(120, 150); c.moveTo(60, 150); c.lineTo(60, 20); c.lineTo(120, 20); c.lineTo(120, 40); c.stroke();
    c.beginPath(); c.arc(120, 52, 12, 0, 7); c.stroke();
    if (fout > 1) { c.beginPath(); c.moveTo(120, 64); c.lineTo(120, 104); c.stroke(); }
    if (fout > 2) { c.beginPath(); c.moveTo(120, 74); c.lineTo(100, 92); c.stroke(); }
    if (fout > 3) { c.beginPath(); c.moveTo(120, 74); c.lineTo(140, 92); c.stroke(); }
    if (fout > 4) { c.beginPath(); c.moveTo(120, 104); c.lineTo(102, 130); c.stroke(); }
    if (fout > 5) { c.beginPath(); c.moveTo(120, 104); c.lineTo(138, 130); c.stroke(); }
    var zicht = woord.split("").map(function (ch) { return geraden.indexOf(ch) >= 0 ? ch : "_"; }).join(" ");
    woordvak.textContent = zicht;
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
