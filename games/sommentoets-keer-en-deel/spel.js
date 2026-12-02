// Sommentoets keer en deel -- tien sommen, tel je score.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 10;
  var goed, index, klaar, antwoord, begin;
  var kop = document.createElement("p"); kop.className = "klad";
  var som = document.createElement("p");
  som.style.cssText = "font-size:2rem;font-weight:700;text-align:center;margin:.6rem 0;";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(2, minmax(110px, 1fr))";
  rooster.style.gap = "12px";
  var meld = document.createElement("p"); meld.className = "klad";
  vlak.appendChild(kop); vlak.appendChild(som); vlak.appendChild(rooster); vlak.appendChild(meld);
  function schud(a) { for (var j = a.length - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[r]; a[r] = t; } return a; }
  function maakSom() {
    var tekst;
    if (Math.random() < 0.5) { var a = 2 + Math.floor(Math.random() * 9), b = 2 + Math.floor(Math.random() * 9); antwoord = a * b; tekst = a + " \u00d7 " + b + " = ?"; }
    else { var b2 = 2 + Math.floor(Math.random() * 9), c = 2 + Math.floor(Math.random() * 9); antwoord = c; tekst = (b2 * c) + " \u00f7 " + b2 + " = ?"; }
    kop.textContent = "Som " + (index + 1) + " van " + AANTAL;
    som.textContent = tekst;
    var set = [antwoord], poging = 0;
    while (set.length < 4 && poging++ < 60) { var k = antwoord + Math.floor(Math.random() * 11) - 5; if (k >= 0 && set.indexOf(k) < 0) set.push(k); }
    while (set.length < 4) set.push(antwoord + set.length);
    rooster.innerHTML = "";
    schud(set).forEach(function (getal) {
      var b3 = document.createElement("button");
      b3.type = "button"; b3.className = "knopje klein";
      b3.style.cssText = "font-size:1.35rem;padding:.8rem;font-weight:700";
      b3.textContent = getal;
      b3.addEventListener("click", function () { kies(getal); });
      rooster.appendChild(b3);
    });
  }
  function kies(getal) {
    if (klaar) return;
    if (getal === antwoord) { goed++; Speelhal.bezig(goed); }
    index++;
    if (index >= AANTAL) return einde();
    maakSom();
  }
  function einde() {
    klaar = true; som.textContent = ""; rooster.innerHTML = "";
    meld.textContent = goed + " van " + AANTAL + " sommen goed.";
    Speelhal.klaar({ score: goed, tijdMs: Date.now() - begin, zetten: AANTAL, gewonnen: goed >= 6, detail: goed + " van " + AANTAL + " goed" });
  }
  function nieuw() { goed = 0; index = 0; klaar = false; begin = Date.now(); meld.textContent = ""; Speelhal.bezig(0); maakSom(); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
