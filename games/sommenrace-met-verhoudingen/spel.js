// Sommenrace met verhoudingen: acht sommen, zo snel als je kunt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var MODUS = "race";
  var AANTAL = 8;
  var SECONDEN = 0;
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

  function opgave() {
    var a = 2 + Math.floor(Math.random() * (5 - 2 + 1));
    var b = 2 + Math.floor(Math.random() * (5 - 2 + 1));
    var k = 4 + Math.floor(Math.random() * (10 - 4 + 1));
    var n = (a + b) * k;
    return { tekst: "Verdeel " + n + " in de verhouding " + a + ":" + b + ". Hoeveel is deel " + a + "?", antwoord: n * a / (a + b) };
  }

  function maakSom() {
    var o = opgave();
    var juist = o.antwoord;
    var opties = [juist];
    var poging = 0;
    while (opties.length < 4 && poging++ < 80) {
      var k = juist + (Math.random() < 0.5 ? -1 : 1) * (1 + Math.floor(Math.random() * 4));
      if (k >= 0 && opties.indexOf(k) < 0) opties.push(k);
    }
    opties.sort(function () { return Math.random() - 0.5; });
    return { tekst: o.tekst, goed: String(juist), opties: opties.map(String) };
  }

  function nieuw() {
    if (klokId) { clearInterval(klokId); klokId = null; }
    klaar = false; goed = 0; gedaan = 0; bezig = false;
    startTijd = Date.now(); resterend = SECONDEN;
    kop.textContent = MODUS === "race" ? "Beantwoord " + AANTAL + " sommen zo snel mogelijk." : "Nog " + SECONDEN + " seconden.";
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