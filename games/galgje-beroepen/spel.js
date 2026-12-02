// Galgje: raad het beroep, letter voor letter. Zes fouten en het is af.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["BAKKER", "LERAAR", "DOKTER", "TIMMERMAN", "POLITIE", "BRANDWEER",
    "KAPPER", "KOK", "PILOOT", "BOER", "SCHILDER", "SLAGER", "VISSER", "ADVOCAAT",
    "JOURNALIST", "LODGIETER", "TUINMAN", "KRUIPENIER"];

  var doek = document.createElement("canvas");
  doek.width = 320; doek.height = 200;
  doek.style.width = "320px"; doek.style.maxWidth = "100%";
  vlak.appendChild(doek);
  var teken = doek.getContext("2d");

  var woordvak = document.createElement("p");
  woordvak.style.cssText = "font-size:1.6rem;letter-spacing:.25em;font-weight:700;text-align:center;margin:.2rem 0";
  vlak.appendChild(woordvak);

  var hintvak = document.createElement("p");
  hintvak.className = "klad";
  vlak.appendChild(hintvak);

  var bord = document.createElement("div");
  bord.className = "grid";
  bord.style.cssText = "grid-template-columns:repeat(7,44px);justify-content:center;margin-top:.5rem";
  vlak.appendChild(bord);

  var woord, geraden, fout, klaar, knoppen = {};

  function galg() {
    teken.clearRect(0, 0, 320, 200);
    teken.strokeStyle = "#776e65"; teken.lineWidth = 6; teken.lineCap = "round";
    // galg
    teken.beginPath(); teken.moveTo(40, 180); teken.lineTo(180, 180);
    teken.moveTo(90, 180); teken.lineTo(90, 30); teken.lineTo(190, 30); teken.lineTo(190, 55);
    teken.stroke();
    teken.lineWidth = 5;
    // hoofd
    if (fout > 0) { teken.beginPath(); teken.arc(190, 75, 20, 0, Math.PI * 2); teken.stroke(); }
    // lijf
    if (fout > 1) { teken.beginPath(); teken.moveTo(190, 95); teken.lineTo(190, 145); teken.stroke(); }
    // armen
    if (fout > 2) { teken.beginPath(); teken.moveTo(190, 105); teken.lineTo(160, 130); teken.stroke(); }
    if (fout > 3) { teken.beginPath(); teken.moveTo(190, 105); teken.lineTo(220, 130); teken.stroke(); }
    // benen
    if (fout > 4) { teken.beginPath(); teken.moveTo(190, 145); teken.lineTo(165, 180); teken.stroke(); }
    if (fout > 5) { teken.beginPath(); teken.moveTo(190, 145); teken.lineTo(215, 180); teken.stroke(); }
  }

  function beeld() {
    woordvak.textContent = woord.split("").map(function (c) {
      return geraden.indexOf(c) >= 0 ? c : "_";
    }).join(" ");
    hintvak.textContent = fout >= 6 ? "Helaas, het woord was " + woord + "." : "Fouten: " + fout + " van 6";
  }

  function raad(letter) {
    if (klaar || geraden.indexOf(letter) >= 0) return;
    geraden.push(letter);
    if (woord.indexOf(letter) < 0) fout++;
    if (knoppen[letter]) knoppen[letter].style.opacity = ".35";
    Speelhal.bezig(woord.split("").filter(function (c) { return geraden.indexOf(c) >= 0; }).length);
    galg();
    beeld();
    if (fout >= 6) stop(false);
    else if (woord.split("").every(function (c) { return geraden.indexOf(c) >= 0; })) stop(true);
  }

  function stop(gewonnen) {
    klaar = true;
    Speelhal.klaar({
      score: gewonnen ? 1 : 0, gewonnen: gewonnen, zetten: geraden.length,
      detail: gewonnen ? "geraden in " + geraden.length + " letters" : "het woord was " + woord
    });
  }

  function nieuw() {
    woord = WOORDEN[Math.floor(Math.random() * WOORDEN.length)];
    geraden = []; fout = 0; klaar = false;
    Object.keys(knoppen).forEach(function (k) { knoppen[k].style.opacity = "1"; });
    Speelhal.bezig(0);
    galg(); beeld();
  }

  "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach(function (letter) {
    var k = document.createElement("button");
    k.type = "button"; k.className = "knopje";
    k.style.cssText = "width:44px;height:44px;font-weight:700";
    k.textContent = letter;
    k.addEventListener("click", function () { raad(letter); });
    knoppen[letter] = k;
    bord.appendChild(k);
  });

  document.addEventListener("keydown", function (e) {
    var l = e.key.toUpperCase();
    if (l.length === 1 && l >= "A" && l <= "Z") raad(l);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
