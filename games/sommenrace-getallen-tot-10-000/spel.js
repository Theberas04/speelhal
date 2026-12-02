// Rekenspel: kies het juiste antwoord uit de knoppen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var SOORT = "sommenrace";
  var MODUS = "tot10000";
  var DOEL = 10;
  var som, antwoord, opties, goed, klaar, begin, resterend, tikker;
  var vraagVak = document.createElement("p");
  vraagVak.style.cssText = "font-size:2rem;font-weight:700;text-align:center;margin:6px 0 14px;min-height:2.4rem;";
  var knoppen = document.createElement("div");
  knoppen.className = "grid";
  knoppen.style.gridTemplateColumns = "repeat(2, minmax(0, 1fr))";
  knoppen.style.gap = "10px";
  knoppen.style.maxWidth = "340px";
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(vraagVak);
  vlak.appendChild(knoppen);
  vlak.appendChild(klad);

  function maakSom() {
    var a, b, c;
    if (MODUS === "deel") {
      b = 2 + Math.floor(Math.random() * 8);
      c = 1 + Math.floor(Math.random() * 9);
      a = b * c;
      return { tekst: a + " : " + b + " =", uit: c };
    }
    if (MODUS === "mix") {
      if (Math.random() < 0.5) {
        a = 2 + Math.floor(Math.random() * 8); b = 2 + Math.floor(Math.random() * 8);
        return { tekst: a + " x " + b + " =", uit: a * b };
      }
      b = 2 + Math.floor(Math.random() * 8); c = 2 + Math.floor(Math.random() * 8); a = b * c;
      return { tekst: a + " : " + b + " =", uit: c };
    }
    if (MODUS === "groot") {
      a = 11 + Math.floor(Math.random() * 89); b = 11 + Math.floor(Math.random() * 89);
      return { tekst: a + " x " + b + " =", uit: a * b };
    }
    a = 100 + Math.floor(Math.random() * 9900);
    b = 100 + Math.floor(Math.random() * 4900);
    if (Math.random() < 0.5) return { tekst: a + " + " + b + " =", uit: a + b };
    if (b > a) { var t = a; a = b; b = t; }
    return { tekst: a + " - " + b + " =", uit: a - b };
  }

  function nieuweSom() {
    som = maakSom();
    antwoord = som.uit;
    vraagVak.textContent = som.tekst;
    var stel = [antwoord];
    var poging = 0;
    while (stel.length < 4 && poging < 60) {
      poging++;
      var afwijking = 1 + Math.floor(Math.random() * Math.max(3, Math.round(Math.abs(antwoord) * 0.3) + 1));
      var k = Math.random() < 0.5 ? antwoord + afwijking : antwoord - afwijking;
      if (k < 0) k = antwoord + afwijking;
      if (stel.indexOf(k) < 0) stel.push(k);
    }
    while (stel.length < 4) stel.push(antwoord + stel.length);
    for (var i = stel.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)); var t = stel[i]; stel[i] = stel[j]; stel[j] = t;
    }
    opties = stel;
    tekenKnoppen();
  }

  function tekenKnoppen() {
    knoppen.innerHTML = "";
    opties.forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "aspect-ratio:auto;padding:.9rem 0;font-size:1.3rem;font-weight:700;";
      b.textContent = o;
      b.addEventListener("click", function () { kies(o); });
      knoppen.appendChild(b);
    });
  }

  function kies(o) {
    if (klaar) return;
    if (o === antwoord) {
      goed++;
      klad.textContent = "Goed! " + goed + " sommen goed.";
      Speelhal.bezig(goed);
      if (SOORT === "sommenrace" && goed >= DOEL) { eindig(true); return; }
      nieuweSom();
    } else {
      klad.textContent = "Helaas, het juiste antwoord was " + antwoord + ".";
      nieuweSom();
    }
  }

  function eindig(gewonnen) {
    if (klaar) return;
    klaar = true;
    if (tikker) clearInterval(tikker);
    Speelhal.klaar({ score: goed, tijdMs: Date.now() - begin, gewonnen: gewonnen,
      detail: goed + " sommen goed" });
  }

  function nieuw() {
    goed = 0; klaar = false; begin = Date.now();
    if (tikker) clearInterval(tikker);
    klad.textContent = "";
    Speelhal.bezig(0);
    if (SOORT === "rekenen") {
      resterend = 60;
      klad.textContent = "Je hebt 60 seconden. Zoveel mogelijk goed!";
      tikker = setInterval(function () {
        if (klaar) return;
        resterend--;
        klad.textContent = "Nog " + resterend + " seconden - " + goed + " goed.";
        if (resterend <= 0) eindig(true);
      }, 1000);
    } else {
      klad.textContent = "Los " + DOEL + " sommen op zo snel als je kunt.";
    }
    nieuweSom();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
