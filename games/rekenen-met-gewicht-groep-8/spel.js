// Quiz: tien sommen, kies het juiste antwoord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 10, nr = 0, goed = 0, klaar = false, huidig;
  var voort = document.createElement("p"); voort.className = "klad";
  var kop = document.createElement("p"); kop.className = "vraag"; kop.style.fontSize = "1.4rem";
  var box = document.createElement("div"); box.className = "grid";
  box.style.gridTemplateColumns = "repeat(2, minmax(120px, 210px))";
  box.style.gap = "10px"; box.style.justifyContent = "center";
  vlak.appendChild(voort); vlak.appendChild(kop); vlak.appendChild(box);

  function genereer() {
    var r = Math.floor(Math.random() * 4), a, b;
    if (r === 0) { a = 1 + Math.floor(Math.random() * 9); return { vraag: a + " ton = ? kg", antwoord: a * 1000 }; }
    if (r === 1) { a = 1 + Math.floor(Math.random() * 9); return { vraag: (a * 1000) + " kg = ? ton", antwoord: a }; }
    if (r === 2) { a = 1 + Math.floor(Math.random() * 4); b = (1 + Math.floor(Math.random() * 9)) * 50; return { vraag: a + " ton + " + b + " kg = ? kg", antwoord: a * 1000 + b }; }
    a = (1 + Math.floor(Math.random() * 5)) * 500; b = (1 + Math.floor(Math.random() * 4)) * 250; return { vraag: a + " kg \u2212 " + b + " kg = ? kg", antwoord: a - b };
  }

  function kies4(antw) {
    var set = [antw], stap = Math.max(1, Math.round(Math.abs(antw) * 0.15));
    var n = 0;
    while (set.length < 4 && n < 60) {
      n++;
      var d = antw + (Math.random() < 0.5 ? -1 : 1) * stap * (1 + Math.floor(Math.random() * 3));
      if (d >= 0 && set.indexOf(d) < 0) set.push(d);
    }
    while (set.length < 4) { var e = Math.floor(Math.random() * 40); if (set.indexOf(e) < 0) set.push(e); }
    return set.sort(function () { return Math.random() - 0.5; });
  }
  function nieuw() { nr = 0; goed = 0; klaar = false; Speelhal.bezig(0); teken(); }
  function teken() {
    if (nr >= AANTAL) return einde();
    huidig = genereer();
    kop.textContent = huidig.vraag;
    voort.textContent = "Som " + (nr + 1) + " van " + AANTAL + " \u2014 goed: " + goed;
    box.innerHTML = "";
    kies4(huidig.antwoord).forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      b.style.fontSize = "1.2rem"; b.style.padding = "16px 10px";
      b.textContent = o;
      b.addEventListener("click", function () { antwoord(o); });
      box.appendChild(b);
    });
  }
  function antwoord(o) {
    if (klaar) return;
    if (o === huidig.antwoord) goed++;
    nr++;
    Speelhal.bezig(Math.round(goed * 100 / AANTAL));
    teken();
  }
  function einde() {
    klaar = true;
    Speelhal.klaar({ score: goed * 10, zetten: AANTAL, gewonnen: goed >= 8,
      detail: goed + " van " + AANTAL + " goed" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
