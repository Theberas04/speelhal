// Onthoud de route: Volg de weg uit je geheugen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var G = 5, LENGTE = 5;
  var route = [], gehad = [], klaar = false, fouten = 0, stap = 0, toon = true, generatie = 0;
  var kop = document.createElement("p"); kop.className = "klad"; vlak.appendChild(kop);
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + G + ", 56px)"; rooster.style.gap = "6px"; rooster.style.justifyContent = "center";
  vlak.appendChild(rooster);

  function nieuw() {
    generatie++;
    var mijnGen = generatie;
    route = []; gehad = []; klaar = false; fouten = 0; stap = 0; toon = true;
    while (route.length < LENGTE) { var i = Math.floor(Math.random() * G * G); if (route.indexOf(i) < 0) route.push(i); }
    Speelhal.bezig(0);
    kop.textContent = "Onthoud de route\u2026";
    teken();
    setTimeout(function () {
      if (mijnGen !== generatie || klaar) return;
      toon = false;
      kop.textContent = "Tik de vakjes in dezelfde volgorde.";
      teken();
    }, 3000);
  }
  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < G * G; i++) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "width:56px;height:56px;font-weight:700;font-size:1.1rem;border-radius:10px;padding:0;";
      var volgnr = route.indexOf(i);
      if (gehad.indexOf(i) >= 0) { b.style.background = "#bcf0cf"; b.style.color = "#135c33"; b.textContent = "OK"; }
      else if (toon && volgnr >= 0) { b.style.background = "#ffe9a8"; b.textContent = String(volgnr + 1); }
      (function (idx) { b.addEventListener("click", function () { klik(idx); }); })(i);
      rooster.appendChild(b);
    }
  }
  function klik(i) {
    if (klaar || toon) return;
    if (i === route[stap]) {
      gehad.push(i); stap++; Speelhal.bezig(stap); teken();
      if (stap === route.length) { klaar = true; kop.textContent = "Goed! De hele route klopt."; Speelhal.klaar({ score: Math.max(0, 50 - fouten * 10), zetten: fouten, gewonnen: true, detail: "route in " + (fouten + route.length) + " tikken" }); }
    } else { fouten++; Speelhal.bezig(stap); kop.textContent = "Dat vakje klopt niet. Probeer de volgende van de route."; }
  }
  window.spelOpnieuw = nieuw; nieuw();
})();
