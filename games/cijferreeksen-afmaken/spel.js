// Cijferreeksen: vul de reeks logisch aan.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 8;
  var n = 0, goed = 0, vragen = [];
  var kop = document.createElement("p");
  kop.className = "klad";
  vlak.appendChild(kop);
  var reeks = document.createElement("p");
  reeks.style.cssText = "font-size:1.6rem;font-weight:700;letter-spacing:2px;margin:10px 0;";
  vlak.appendChild(reeks);
  var grid = document.createElement("div");
  grid.className = "grid";
  grid.style.gridTemplateColumns = "repeat(2, 130px)";
  grid.style.gap = "10px";
  vlak.appendChild(grid);

  function maakVraag() {
    var soort = Math.floor(Math.random() * 4);
    var a = 1 + Math.floor(Math.random() * 6), k = 2 + Math.floor(Math.random() * 6), t = [];
    if (soort === 0) { for (var i = 0; i < 5; i++) t.push(a + i * k); }
    else if (soort === 1) { var v = a; for (var j = 0; j < 5; j++) { t.push(v); v *= 2; } }
    else if (soort === 2) { var s = a + 1; for (var m = 0; m < 5; m++) t.push((s + m) * (s + m)); }
    else { var p = a, q = a + k; t.push(p, q); for (var r = 0; r < 3; r++) { var z = p + q; t.push(z); p = q; q = z; } }
    var antwoord = t[4];
    var opties = [antwoord];
    while (opties.length < 4) {
      var c = antwoord + (Math.floor(Math.random() * 11) - 5) * (soort === 2 ? 3 : k);
      if (c !== antwoord && c > 0 && opties.indexOf(c) < 0) opties.push(c);
      if (opties.length > 8) break;
    }
    while (opties.length < 4) opties.push(antwoord + opties.length);
    for (var s2 = opties.length - 1; s2 > 0; s2--) { var jj = Math.floor(Math.random() * (s2 + 1)); var tmp = opties[s2]; opties[s2] = opties[jj]; opties[jj] = tmp; }
    return { toon: t.slice(0, 4), antwoord: antwoord, opties: opties };
  }

  function nieuw() {
    n = 0; goed = 0; vragen = [];
    for (var i = 0; i < AANTAL; i++) vragen.push(maakVraag());
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    if (n >= vragen.length) { eindig(); return; }
    var v = vragen[n];
    kop.textContent = "Reeks " + (n + 1) + " van " + vragen.length + ": wat komt er daarna?";
    reeks.textContent = v.toon.join("  ") + "  ?";
    grid.innerHTML = "";
    v.opties.forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      b.style.cssText = "height:56px;font-size:1.1rem;";
      b.textContent = o;
      b.addEventListener("click", function () { kies(o); });
      grid.appendChild(b);
    });
  }

  function kies(o) {
    if (o === vragen[n].antwoord) goed++;
    n++;
    Speelhal.bezig(goed * 100);
    teken();
  }

  function eindig() {
    Speelhal.klaar({ score: goed * 100, zetten: vragen.length, gewonnen: goed === vragen.length,
      detail: goed + " van " + vragen.length + " reeksen goed" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
