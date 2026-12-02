(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 10;
  var SOORTVRAAG = "deel";
  var MINA = 1, MAXA = 10, MINB = 2, MAXB = 10;
  var MODUS = "punten";
  var begintijd = 0, goed = 0, fout = 0, vraag = null, klaar = false, beurt = 0;

  var kop = document.createElement("p");
  kop.className = "klad";
  var som = document.createElement("h2");
  som.style.cssText = "font-size:2.2rem;margin:.3rem 0;text-align:center;";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(2, minmax(120px, 1fr))";
  rooster.style.gap = "12px";
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = MODUS === "tijd" ? "Reken zo snel als je kunt tegen de klok." : "Kies het goede antwoord.";
  vlak.appendChild(kop);
  vlak.appendChild(som);
  vlak.appendChild(rooster);
  vlak.appendChild(klad);

  function rand(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }

  function maakVraag() {
    var a, b, tekst, uit;
    if (SOORTVRAAG === "keer") {
      a = rand(MINA, MAXA); b = rand(MINB, MAXB);
      tekst = a + " \u00d7 " + b; uit = a * b;
    } else {
      b = rand(MINB, MAXB); uit = rand(1, MAXA); a = b * uit;
      tekst = a + " : " + b;
    }
    var set = [uit];
    while (set.length < 4) {
      var k = uit + rand(-9, 9);
      if (k >= 0 && set.indexOf(k) < 0) set.push(k);
    }
    set.sort(function () { return Math.random() - 0.5; });
    return { tekst: tekst, uit: uit, opties: set };
  }

  function nieuw() {
    begintijd = Date.now(); goed = 0; fout = 0; vraag = null; klaar = false; beurt = 0;
    Speelhal.bezig(0);
    volgende();
  }

  function volgende() {
    if (klaar) return;
    if (goed + fout >= AANTAL) return einde();
    beurt++;
    vraag = maakVraag();
    som.textContent = vraag.tekst + " = ?";
    kop.textContent = "Som " + beurt + " van " + AANTAL;
    rooster.innerHTML = "";
    vraag.opties.forEach(function (o) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje";
      knop.style.cssText = "font-size:1.6rem;font-weight:700;min-height:66px;aspect-ratio:auto;padding:.6rem;";
      knop.textContent = o;
      knop.addEventListener("click", function () { kies(o, knop); });
      rooster.appendChild(knop);
    });
  }

  function kies(o, knop) {
    if (klaar || !vraag) return;
    if (o === vraag.uit) {
      goed++;
      knop.style.background = "#d7f5e3";
      knop.style.borderColor = "#0f9d58";
      Speelhal.bezig(goed * 10);
    } else {
      fout++;
      knop.style.background = "#fde0e0";
      knop.style.borderColor = "#c0272d";
    }
    vraag = null;
    setTimeout(function () {
      if (klaar) return;
      if (goed + fout >= AANTAL) einde();
      else volgende();
    }, 420);
  }

  function einde() {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({
      score: goed * 10,
      tijdMs: Date.now() - begintijd,
      zetten: goed + fout,
      gewonnen: goed >= Math.ceil(AANTAL * 0.6),
      detail: goed + " van " + AANTAL + " sommen goed"
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
