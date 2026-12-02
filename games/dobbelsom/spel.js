// Dobbelsom: reken de som van twee dobbelstenen uit.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RONDEN = 8;
  var ronde, goed, worp, opties, klaar;
  var kop = document.createElement("p");
  kop.className = "klad";
  vlak.appendChild(kop);
  var dobbels = document.createElement("p");
  dobbels.style.cssText = "font-size:2.4rem;font-weight:700;text-align:center;";
  vlak.appendChild(dobbels);
  var grid = document.createElement("div");
  grid.className = "grid";
  grid.style.gridTemplateColumns = "repeat(4, 70px)";
  grid.style.gap = "10px";
  grid.style.justifyContent = "center";
  vlak.appendChild(grid);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function nieuwWorp() {
    var a = 1 + Math.floor(Math.random() * 6), b = 1 + Math.floor(Math.random() * 6);
    worp = a + b;
    var o = [worp];
    while (o.length < 4) { var c = 2 + Math.floor(Math.random() * 11); if (o.indexOf(c) < 0) o.push(c); }
    opties = schud(o);
  }
  function nieuw() { ronde = 1; goed = 0; klaar = false; nieuwWorp(); Speelhal.bezig(0); teken(); }

  function teken() {
    kop.textContent = "Worp " + ronde + " van " + RONDEN + " -- goed: " + goed + ". Wat is de som?";
    dobbels.textContent = "?  +  ?";
    grid.innerHTML = "";
    opties.forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje"; b.textContent = o;
      b.style.cssText = "height:50px;font-size:1.1rem;";
      b.addEventListener("click", function () { kies(o); });
      grid.appendChild(b);
    });
  }

  function kies(o) {
    if (klaar) return;
    if (o === worp) goed++;
    Speelhal.bezig(goed * 100);
    ronde++;
    if (ronde > RONDEN) { klaar = true; Speelhal.klaar({ score: goed * 100, gewonnen: goed >= 6, detail: goed + " van " + RONDEN + " goed" }); return; }
    nieuwWorp(); teken();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
