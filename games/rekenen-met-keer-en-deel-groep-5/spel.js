// Rekenen met keer en deel -- oefen sommen en tel je score.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var FAC_LO = 2, FAC_HI = 12, TIJDLIMIET = 60;
  var vraagVak = document.createElement("p");
  vraagVak.style.cssText = "font-size:2rem;font-weight:700;text-align:center;margin:6px 0 14px;min-height:2.4rem;";
  var knoppen = document.createElement("div");
  knoppen.className = "grid";
  knoppen.style.gridTemplateColumns = "repeat(2, minmax(0, 1fr))";
  knoppen.style.gap = "10px";
  knoppen.style.maxWidth = "340px";
  var klad = document.createElement("p"); klad.className = "klad";
  vlak.appendChild(vraagVak); vlak.appendChild(knoppen); vlak.appendChild(klad);
  var som, antwoord, goed, klaar, begin, resterend, tikker;

  function tussen() { return FAC_LO + Math.floor(Math.random() * (FAC_HI - FAC_LO + 1)); }
  function maakSom() {
    if (Math.random() < 0.5) {
      var a = tussen(), b = tussen();
      return { tekst: a + " \u00d7 " + b + " =", uit: a * b };
    }
    var b2 = Math.max(2, tussen());
    var c = 1 + Math.floor(Math.random() * FAC_HI);
    return { tekst: (b2 * c) + " \u00f7 " + b2 + " =", uit: c };
  }
  function nieuweSom() {
    som = maakSom(); antwoord = som.uit;
    vraagVak.textContent = som.tekst;
    var stel = [antwoord], poging = 0;
    while (stel.length < 4 && poging < 60) {
      poging++;
      var af = 1 + Math.floor(Math.random() * Math.max(3, Math.round(Math.abs(antwoord) * 0.3) + 1));
      var k = Math.random() < 0.5 ? antwoord + af : antwoord - af;
      if (k < 0) k = antwoord + af;
      if (stel.indexOf(k) < 0) stel.push(k);
    }
    while (stel.length < 4) stel.push(antwoord + stel.length);
    for (var i = stel.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = stel[i]; stel[i] = stel[j]; stel[j] = t; }
    knoppen.innerHTML = "";
    stel.forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "padding:.9rem 0;font-size:1.3rem;font-weight:700;";
      b.textContent = o;
      b.addEventListener("click", function () { kies(o); });
      knoppen.appendChild(b);
    });
  }
  function kies(o) {
    if (klaar) return;
    if (o === antwoord) { goed++; klad.textContent = "Goed! " + goed + " sommen goed."; Speelhal.bezig(goed); }
    else klad.textContent = "Helaas, het juiste antwoord was " + antwoord + ".";
    nieuweSom();
  }
  function eindig() {
    if (klaar) return;
    klaar = true;
    clearInterval(tikker);
    vraagVak.textContent = "";
    knoppen.innerHTML = "";
    klad.textContent = "Tijd! Je had " + goed + " sommen goed.";
    Speelhal.klaar({ score: goed, tijdMs: Date.now() - begin, gewonnen: goed >= 1, detail: goed + " sommen goed" });
  }
  function nieuw() {
    goed = 0; klaar = false; begin = Date.now(); resterend = TIJDLIMIET;
    clearInterval(tikker);
    klad.textContent = "Je hebt " + TIJDLIMIET + " seconden. Zoveel mogelijk goed!";
    Speelhal.bezig(0);
    nieuweSom();
    tikker = setInterval(function () {
      if (klaar) return;
      resterend--;
      klad.textContent = "Nog " + resterend + " seconden - " + goed + " goed.";
      if (resterend <= 0) eindig();
    }, 1000);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
