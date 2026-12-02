// Rekenen: breuken optellen met dezelfde noemer
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var MODUS = "punten";
  var AANTAL = 0;
  var SECONDEN = 60;
  var vraag, klaar, startTijd, resterend, klokId, goed, gedaan, bezig;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:14px;align-items:center;max-width:560px;width:100%";
  vlak.appendChild(scherm);
  var vraagVak = document.createElement("div");
  vraagVak.style.cssText = "font-size:1.35rem;font-weight:700;text-align:center;min-height:2rem";
  var optiesVak = document.createElement("div");
  optiesVak.className = "grid";
  optiesVak.style.cssText = "grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;width:100%";
  scherm.appendChild(vraagVak);
  scherm.appendChild(optiesVak);
  var kop = document.createElement("p");
  kop.className = "klad";
  vlak.appendChild(kop);

  function maakSom() {
  var n = 4 + Math.floor(Math.random() * 8);
  var a = 1 + Math.floor(Math.random() * (n - 2));
  var b = 1 + Math.floor(Math.random() * (n - 1 - a > 0 ? n - 1 - a : 1));
  var som = a + b;
  var goed = som + "/" + n;
  var opties = [goed, som + "/" + (2 * n), (som + 1) + "/" + n, a * b + "/" + n].filter(function (v, i, arr) {
    return arr.indexOf(v) === i;
  });
  opties.sort(function () { return Math.random() - 0.5; });
  return { tekst: a + "/" + n + " + " + b + "/" + n + " = ?", goed: goed, opties: opties };
}

  function nieuw() {
    if (klokId) { clearInterval(klokId); klokId = null; }
    klaar = false; goed = 0; gedaan = 0; bezig = false;
    startTijd = Date.now(); resterend = SECONDEN;
    kop.textContent = "Zoveel mogelijk sommen goed in 60 seconden.";
    Speelhal.bezig(0);
    volgendeVraag();
    if (MODUS === "punten") {
      klokId = setInterval(function () {
        if (klaar) return;
        resterend--;
        kop.textContent = "Tijd: " + resterend + " s   Goed: " + goed;
        if (resterend <= 0) einde();
      }, 1000);
    } else {
      klokId = setInterval(function () {
        if (!klaar) kop.textContent = "Som " + (gedaan + 1) + " van " + AANTAL +
          "   Goed: " + goed + "   Tijd: " + window.SpeelhalTijd(Date.now() - startTijd);
      }, 400);
    }
  }

  function volgendeVraag() {
    if (klaar) return;
    vraag = maakSom();
    vraagVak.textContent = vraag.tekst;
    optiesVak.innerHTML = "";
    vraag.opties.forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje klein";
      b.style.cssText = "font-size:1.1rem;font-weight:700;padding:.7rem;";
      b.textContent = o;
      b.addEventListener("click", function () { kies(o); });
      optiesVak.appendChild(b);
    });
  }

  function kies(waarde) {
    if (klaar || bezig) return;
    bezig = true;
    gedaan++;
    if (String(waarde) === String(vraag.goed)) goed++;
    Speelhal.bezig(goed * 10);
    if (MODUS === "race" && gedaan >= AANTAL) { einde(); return; }
    setTimeout(function () { bezig = false; if (!klaar) volgendeVraag(); }, 300);
  }

  function einde() {
    if (klaar) return;
    klaar = true;
    if (klokId) { clearInterval(klokId); klokId = null; }
    var ms = Date.now() - startTijd;
    Speelhal.klaar({ score: goed * 10, tijdMs: ms, zetten: gedaan,
      gewonnen: gedaan > 0 && goed >= Math.ceil(gedaan * 0.6),
      detail: goed + " van " + gedaan + " sommen goed" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
