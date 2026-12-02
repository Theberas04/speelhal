// Onthoud de tekening: Maak de tekening precies na.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var G = 5, AANTAL = 6;
  var doel = [], gekozen = [], klaar = false, toonVak = true, generatie = 0;
  var kop = document.createElement("p"); kop.className = "klad"; vlak.appendChild(kop);
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + G + ", 56px)"; rooster.style.gap = "6px"; rooster.style.justifyContent = "center";
  vlak.appendChild(rooster);
  var klaarKnop = document.createElement("button"); klaarKnop.type = "button"; klaarKnop.className = "knopje klein";
  klaarKnop.textContent = "Klaar"; klaarKnop.style.marginTop = "10px"; klaarKnop.addEventListener("click", beoordeel);
  vlak.appendChild(klaarKnop);

  function nieuw() {
    generatie++;
    var mijnGen = generatie;
    doel = []; gekozen = []; klaar = false; toonVak = true;
    while (doel.length < AANTAL) { var i = Math.floor(Math.random() * G * G); if (doel.indexOf(i) < 0) doel.push(i); }
    Speelhal.bezig(0);
    kop.textContent = "Onthoud de tekening\u2026";
    teken();
    setTimeout(function () {
      if (mijnGen !== generatie || klaar) return;
      toonVak = false;
      kop.textContent = "Tik dezelfde vakjes aan. (" + doel.length + " vakjes)";
      teken();
    }, 3000);
  }
  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < G * G; i++) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "width:56px;height:56px;border-radius:10px;padding:0;";
      if (toonVak && doel.indexOf(i) >= 0) b.style.background = "#f6c945";
      else if (!toonVak && gekozen.indexOf(i) >= 0) b.style.background = "#bcd7f6";
      (function (idx) { b.addEventListener("click", function () { klik(idx); }); })(i);
      rooster.appendChild(b);
    }
  }
  function klik(i) {
    if (klaar || toonVak) return;
    var p = gekozen.indexOf(i);
    if (p >= 0) gekozen.splice(p, 1); else gekozen.push(i);
    Speelhal.bezig(gekozen.length); teken();
  }
  function beoordeel() {
    if (klaar || toonVak) return;
    klaar = true;
    var goed = 0, fout = 0;
    doel.forEach(function (i) { if (gekozen.indexOf(i) >= 0) goed++; else fout++; });
    gekozen.forEach(function (i) { if (doel.indexOf(i) < 0) fout++; });
    Speelhal.bezig(goed);
    kop.textContent = "Klaar: " + goed + " van " + doel.length + " vakjes goed.";
    Speelhal.klaar({ score: goed, zetten: fout, gewonnen: goed === doel.length, detail: goed + " goed, " + fout + " fout" });
  }
  window.spelOpnieuw = nieuw; nieuw();
})();
