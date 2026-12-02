// Spelling: het lichaam. Kies de juiste schrijfwijze van het lichaamsdeel.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["SCHOUDER", "ELLEBOOG", "ENKEL", "VINGER", "HART", "SPIER",
    "NEUS", "MOND", "TAND", "KNIE", "WANG", "SKEEN"];

  var kop = document.createElement("p");
  kop.className = "klad";
  vlak.appendChild(kop);
  var vraag = document.createElement("p");
  vraag.style.cssText = "font-size:1.3rem;font-weight:700;text-align:center";
  vlak.appendChild(vraag);
  var knoppen = document.createElement("div");
  knoppen.style.cssText = "display:flex;gap:10px;justify-content:center;flex-wrap:wrap";
  vlak.appendChild(knoppen);

  var klaar, goed, timer, seconde = 60, start;

  function misschrijf(w, soort) {
    var a = w.split("");
    if (soort === 0 && a.length > 2) { var i = Math.floor(Math.random() * (a.length - 1)); var t = a[i]; a[i] = a[i + 1]; a[i + 1] = t; }
    else if (soort === 1) { var j = Math.floor(Math.random() * a.length); a.splice(j, 0, a[j]); }
    else { var k = Math.floor(Math.random() * a.length); a.splice(k, 1); }
    var uit = a.join("");
    return uit === w || uit.length < 2 ? misschrijf(w, (soort + 1) % 3) : uit;
  }

  function nieuweVraag() {
    if (klaar) return;
    knoppen.innerHTML = "";
    var w = WOORDEN[Math.floor(Math.random() * WOORDEN.length)];
    var opties = [w, misschrijf(w, 0), misschrijf(w, 1)];
    if (opties[1] === opties[2]) opties[2] = misschrijf(w, 2);
    for (var i = opties.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = opties[i]; opties[i] = opties[j]; opties[j] = t; }
    vraag.textContent = "Welke spelling is goed?";
    opties.forEach(function (o) {
      var k = document.createElement("button");
      k.type = "button"; k.className = "knopje klein";
      k.style.cssText = "padding:.7rem 1rem;font-weight:700;font-size:1.05rem;min-height:48px";
      k.textContent = o;
      k.addEventListener("click", function () {
        if (klaar) return;
        if (o === w) { goed++; Speelhal.bezig(goed); nieuweVraag(); }
        else { k.style.background = "#ffd7d7"; }
      });
      knoppen.appendChild(k);
    });
  }

  function stop() {
    klaar = true;
    clearInterval(timer);
    Speelhal.klaar({ score: goed, gewonnen: goed > 0, zetten: goed,
      detail: goed + " woorden goed gespeld" });
  }

  function nieuw() {
    klaar = false; goed = 0; seconde = 60; start = Date.now();
    Speelhal.bezig(0);
    if (timer) clearInterval(timer);
    kop.textContent = "Nog 60 s \u2014 goed: 0";
    timer = setInterval(function () {
      seconde--;
      kop.textContent = "Nog " + seconde + " s \u2014 goed: " + goed;
      if (seconde <= 0) stop();
    }, 1000);
    nieuweVraag();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
