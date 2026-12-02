// Sommenrace met keer en deel -- tien sommen zo snel mogelijk goed.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 10;
  var goed, index, klaar, begin, antwoord, resterend, tikker;
  var kop = document.createElement("p"); kop.className = "klad";
  var som = document.createElement("p");
  som.style.cssText = "font-size:2.1rem;font-weight:700;text-align:center;margin:.6rem 0;";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(2, minmax(110px, 1fr))";
  rooster.style.gap = "12px";
  var meld = document.createElement("p"); meld.className = "klad";
  vlak.appendChild(kop); vlak.appendChild(som); vlak.appendChild(rooster); vlak.appendChild(meld);

  function schud(a) { for (var j = a.length - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[r]; a[r] = t; } return a; }
  function maakSom() {
    var a, b, tekst;
    if (Math.random() < 0.5) {
      a = 2 + Math.floor(Math.random() * 9); b = 2 + Math.floor(Math.random() * 9);
      antwoord = a * b; tekst = a + " \u00d7 " + b + " = ?";
    } else {
      b = 2 + Math.floor(Math.random() * 9); var c = 2 + Math.floor(Math.random() * 9);
      antwoord = c; tekst = (b * c) + " \u00f7 " + b + " = ?";
    }
    kop.textContent = "Som " + (index + 1) + " van " + AANTAL + " -- nog " + resterend + " seconden";
    som.textContent = tekst;
    var set = [antwoord], poging = 0;
    while (set.length < 4 && poging++ < 60) { var k = antwoord + Math.floor(Math.random() * 11) - 5; if (k >= 0 && set.indexOf(k) < 0) set.push(k); }
    while (set.length < 4) set.push(antwoord + set.length);
    rooster.innerHTML = "";
    schud(set).forEach(function (getal) {
      var b2 = document.createElement("button");
      b2.type = "button"; b2.className = "knopje klein";
      b2.style.cssText = "font-size:1.35rem;padding:.8rem;font-weight:700";
      b2.textContent = getal;
      b2.addEventListener("click", function () { kies(getal); });
      rooster.appendChild(b2);
    });
  }
  function kies(getal) {
    if (klaar) return;
    if (getal === antwoord) { goed++; Speelhal.bezig(goed); }
    index++;
    if (index >= AANTAL) return stop();
    maakSom();
  }
  function stop() {
    if (klaar) return;
    klaar = true; clearInterval(tikker);
    som.textContent = ""; rooster.innerHTML = "";
    var sec = (Date.now() - begin) / 1000;
    meld.textContent = goed + " van " + AANTAL + " sommen goed in " + sec.toFixed(1) + " s";
    Speelhal.klaar({ score: Math.max(0, 1000 - Math.round(sec * 10)), tijdMs: Date.now() - begin, zetten: AANTAL, gewonnen: goed >= 6, detail: goed + " van " + AANTAL + " goed" });
  }
  function nieuw() {
    goed = 0; index = 0; klaar = false; begin = Date.now(); resterend = 90;
    clearInterval(tikker); meld.textContent = "";
    tikker = setInterval(function () {
      if (klaar) return;
      resterend--;
      kop.textContent = "Som " + (index + 1) + " van " + AANTAL + " -- nog " + resterend + " seconden";
      if (resterend <= 0) stop();
    }, 1000);
    Speelhal.bezig(0);
    maakSom();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
