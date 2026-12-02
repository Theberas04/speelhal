// Galgje: raad het woord uit het thema de zomer letter voor letter.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["ZOMER", "STRAND", "ZONNEHOED", "IJSJE", "PARASOL", "VAKANTIE", "WATERMELOEN", "ZONNEBLOEM", "KAMPEREN", "STRANDBAL", "PICKNICK", "ZONNEBADEN", "FIETSEN", "WANDELEN", "ZONNEBRAND"];
  var doek = document.createElement("canvas");
  doek.width = 300; doek.height = 190;
  doek.style.width = "300px"; doek.style.maxWidth = "100%";
  vlak.appendChild(doek);
  var teken = doek.getContext("2d");
  var woordvak = document.createElement("p");
  woordvak.style.cssText = "font-size:1.5rem;letter-spacing:.2em;font-weight:700;text-align:center;margin:.2rem 0";
  vlak.appendChild(woordvak);
  var hintvak = document.createElement("p");
  hintvak.className = "klad";
  vlak.appendChild(hintvak);
  var bord = document.createElement("div");
  bord.className = "grid";
  bord.style.cssText = "grid-template-columns:repeat(7,42px);justify-content:center;margin-top:.4rem";
  vlak.appendChild(bord);
  var woord, geraden, fout, klaar, knoppen = {};

  function galg() {
    teken.clearRect(0, 0, 300, 190);
    teken.strokeStyle = "#776e65"; teken.lineWidth = 5; teken.lineCap = "round";
    teken.beginPath();
    teken.moveTo(30, 170); teken.lineTo(150, 170);
    teken.moveTo(70, 170); teken.lineTo(70, 25); teken.lineTo(170, 25); teken.lineTo(170, 48);
    teken.stroke();
    teken.lineWidth = 4;
    if (fout > 0) { teken.beginPath(); teken.arc(170, 66, 17, 0, Math.PI * 2); teken.stroke(); }
    if (fout > 1) { teken.beginPath(); teken.moveTo(170, 83); teken.lineTo(170, 126); teken.stroke(); }
    if (fout > 2) { teken.beginPath(); teken.moveTo(170, 92); teken.lineTo(146, 112); teken.stroke(); }
    if (fout > 3) { teken.beginPath(); teken.moveTo(170, 92); teken.lineTo(194, 112); teken.stroke(); }
    if (fout > 4) { teken.beginPath(); teken.moveTo(170, 126); teken.lineTo(150, 156); teken.stroke(); }
    if (fout > 5) { teken.beginPath(); teken.moveTo(170, 126); teken.lineTo(190, 156); teken.stroke(); }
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
    galg(); beeld();
    if (fout >= 6) stop(false);
    else if (woord.split("").every(function (c) { return geraden.indexOf(c) >= 0; })) stop(true);
  }
  function stop(gewonnen) {
    klaar = true;
    Speelhal.klaar({ score: gewonnen ? 1 : 0, gewonnen: gewonnen, zetten: geraden.length,
      detail: gewonnen ? "geraden in " + geraden.length + " letters" : "het woord was " + woord });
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
    k.style.cssText = "width:42px;height:42px;font-weight:700";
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