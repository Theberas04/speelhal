// Galgje met hints: bij elke fout krijg je een tip.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [
    { w: "PAN", hint: "Om in te bakken of te braden" },
    { w: "POT", hint: "Om soep of pasta in te koken" },
    { w: "MES", hint: "Om mee te snijden" },
    { w: "VORK", hint: "Bestek met tanden" },
    { w: "LEPEL", hint: "Om soep mee te eten" },
    { w: "BORD", hint: "Waar je eten op legt" },
    { w: "KOPJE", hint: "Klein kommetje met oor voor koffie" },
    { w: "GLAS", hint: "Om uit te drinken" },
    { w: "KOELKAST", hint: "Houdt eten koud" },
    { w: "OVEN", hint: "Waar je iets in bakt" },
    { w: "AANRECHT", hint: "Werkblad in de keuken" },
    { w: "SNIJPLANK", hint: "Waar je groente op snijdt" },
    { w: "SPATEL", hint: "Om in de pan te roeren" },
    { w: "WATERKOKER", hint: "Kookt water voor thee" },
    { w: "ZEEF", hint: "Om meel mee te zeven" },
    { w: "ROERSPAAN", hint: "Plat houtje om mee te roeren" },
    { w: "MAGNETRON", hint: "Verwarmt eten heel snel" },
    { w: "KEUKENROL", hint: "Rol met papier om mee te vegen" }
  ];

  var doek = document.createElement("canvas");
  doek.width = 240; doek.height = 150;
  doek.style.width = "240px"; doek.style.maxWidth = "100%";
  vlak.appendChild(doek);
  var teken = doek.getContext("2d");

  var woordvak = document.createElement("p");
  woordvak.style.cssText = "font-size:1.5rem;letter-spacing:.2em;font-weight:700;text-align:center;margin:.2rem 0";
  vlak.appendChild(woordvak);
  var hintvak = document.createElement("p");
  hintvak.className = "klad";
  hintvak.style.cssText = "color:#7c3aed;font-weight:600;min-height:1.2em";
  vlak.appendChild(hintvak);
  var bord = document.createElement("div");
  bord.className = "grid";
  bord.style.cssText = "grid-template-columns:repeat(7,42px);justify-content:center;margin-top:.4rem";
  vlak.appendChild(bord);

  var woord, hint, geraden, fout, klaar, knoppen = {};

  function galg() {
    teken.clearRect(0, 0, 240, 150);
    teken.strokeStyle = "#776e65"; teken.lineWidth = 5; teken.lineCap = "round";
    teken.beginPath();
    teken.moveTo(20, 135); teken.lineTo(130, 135);
    teken.moveTo(60, 135); teken.lineTo(60, 20); teken.lineTo(140, 20); teken.lineTo(140, 40);
    teken.stroke();
    teken.lineWidth = 4;
    if (fout > 0) { teken.beginPath(); teken.arc(140, 55, 15, 0, Math.PI * 2); teken.stroke(); }
    if (fout > 1) { teken.beginPath(); teken.moveTo(140, 70); teken.lineTo(140, 108); teken.stroke(); }
    if (fout > 2) { teken.beginPath(); teken.moveTo(140, 78); teken.lineTo(118, 96); teken.stroke(); }
    if (fout > 3) { teken.beginPath(); teken.moveTo(140, 78); teken.lineTo(162, 96); teken.stroke(); }
    if (fout > 4) { teken.beginPath(); teken.moveTo(140, 108); teken.lineTo(122, 132); teken.stroke(); }
    if (fout > 5) { teken.beginPath(); teken.moveTo(140, 108); teken.lineTo(158, 132); teken.stroke(); }
  }
  function beeld() {
    woordvak.textContent = woord.split("").map(function (c) { return geraden.indexOf(c) >= 0 ? c : "_"; }).join(" ");
    hintvak.textContent = fout === 0 ? "Tip komt bij de eerste fout." : "Tip: " + hint;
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
      detail: gewonnen ? "met " + fout + " fouten" : "het woord was " + woord });
  }
  function nieuw() {
    var keuze = WOORDEN[Math.floor(Math.random() * WOORDEN.length)];
    woord = keuze.w; hint = keuze.hint;
    geraden = []; fout = 0; klaar = false;
    Object.keys(knoppen).forEach(function (k) { knoppen[k].style.opacity = "1"; });
    Speelhal.bezig(0); galg(); beeld();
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
    var l = String(e.key || "").toUpperCase();
    if (l.length === 1 && l >= "A" && l <= "Z") raad(l);
  });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
