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
    var EENH = { L: 1000, dl: 100, cl: 10, ml: 1 };
    var paren = [["L", "ml"], ["dl", "ml"], ["cl", "ml"], ["L", "cl"], ["dl", "cl"]];
    var r = Math.random();
    if (true && r < 0.4) {
      var keuze = paren[Math.floor(Math.random() * paren.length)];
      var groot = keuze[0], klein = keuze[1];
      var a = 1 + Math.floor(Math.random() * 6), b = 1 + Math.floor(Math.random() * 9);
      var f = EENH[groot] / EENH[klein];
      return { vraag: a + " " + groot + " + " + b + " " + klein + " = ? " + klein, antwoord: a * f + b };
    }
    var pa = paren[Math.floor(Math.random() * paren.length)];
    var bron = pa[0], doel = pa[1];
    var v = 1 + Math.floor(Math.random() * (EENH[bron] / EENH[doel] >= 100 ? 5 : 9));
    return { vraag: v + " " + bron + "_vraag".replace("_vraag", " = ? " + doel), antwoord: v * (EENH[bron] / EENH[doel]) };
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
