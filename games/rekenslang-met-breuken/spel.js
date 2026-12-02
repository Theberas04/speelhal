// Rekenslang met breuken: Volg de reeks breuken.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 6, n = 0, goed = 0, fout = 0, klaar = false;
  var kop = document.createElement("p"); kop.className = "klad"; vlak.appendChild(kop);
  var reeksvak = document.createElement("p"); reeksvak.className = "vraag"; reeksvak.style.cssText = "font:700 1.5rem monospace;letter-spacing:2px;";
  vlak.appendChild(reeksvak);
  var box = document.createElement("div"); box.className = "grid";
  box.style.gridTemplateColumns = "repeat(4, 84px)"; box.style.gap = "10px"; box.style.justifyContent = "center";
  vlak.appendChild(box);

  function maakReeks() {
    var t = Math.floor(Math.random() * 2);
    if (t === 0) {
      var d = [2, 3, 4, 5, 6, 8][Math.floor(Math.random() * 6)];
      var a = 1 + Math.floor(Math.random() * (d - 1));
      var termen = [a + "/" + d, (a + 1) + "/" + d, (a + 2) + "/" + d];
      return { toon: termen, antwoord: (a + 3) + "/" + d };
    }
    var d2 = [2, 3, 4, 5][Math.floor(Math.random() * 4)];
    var b = 1 + Math.floor(Math.random() * (d2 - 1));
    var termen2 = [b + "/" + (d2 * 4), (b * 2) + "/" + (d2 * 4), (b * 4) + "/" + (d2 * 4)];
    return { toon: termen2, antwoord: (b * 8) + "/" + (d2 * 4) };
  }
  function waarde(s) { var p = s.split("/"); return Number(p[0]) / Number(p[1]); }
  function ronde() {
    if (n >= AANTAL) return einde();
    var r = maakReeks();
    reeksvak.textContent = r.toon.join(",  ") + ",  ?";
    kop.textContent = "Vraag " + (n + 1) + " van " + AANTAL + ": welke breuk komt erachter?";
    var opties = [r.antwoord];
    while (opties.length < 4) {
      var p = r.antwoord.split("/");
      var k = (Number(p[0]) + (Math.floor(Math.random() * 5) - 2)) + "/" + p[1];
      if (opties.indexOf(k) < 0 && Number(k.split("/")[0]) > 0) opties.push(k);
    }
    for (var i = opties.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var tmp = opties[i]; opties[i] = opties[j]; opties[j] = tmp; }
    box.innerHTML = "";
    opties.forEach(function (o) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "width:84px;height:64px;font-size:1.3rem;border-radius:12px;font-family:monospace;"; b.textContent = o;
      b.addEventListener("click", function () {
        if (klaar) return;
        if (Math.abs(waarde(o) - waarde(r.antwoord)) < 1e-9) goed++; else fout++;
        Speelhal.bezig(goed); n++; ronde();
      });
      box.appendChild(b);
    });
  }
  function einde() { klaar = true; kop.textContent = "Klaar: " + goed + " van " + AANTAL + " goed."; Speelhal.klaar({ score: goed * 10, zetten: fout, gewonnen: goed >= 4, detail: goed + " van " + AANTAL + " goed" }); }
  function nieuw() { n = 0; goed = 0; fout = 0; klaar = false; Speelhal.bezig(0); ronde(); }
  window.spelOpnieuw = nieuw; nieuw();
})();
