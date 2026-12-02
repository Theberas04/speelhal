// Quiz: de lente -- tien meerkeuzevragen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [{"vraag": "In welk seizoen groeien de eerste bloemen?", "opties": ["lente", "herfst", "winter", "zomer"], "goed": 0}, {"vraag": "Welk dier ontpopt uit een pop?", "opties": ["vlinder", "kikker", "vogel", "vis"], "goed": 0}, {"vraag": "Welke maand is een lentemaand?", "opties": ["april", "december", "augustus", "november"], "goed": 0}, {"vraag": "Wat komt er uit een ei van een kip?", "opties": ["kuiken", "kalf", "lam", "big"], "goed": 0}, {"vraag": "Welke kleur krijgt de natuur in de lente?", "opties": ["groen", "grijs", "bruin", "wit"], "goed": 0}, {"vraag": "Wat verzamelt een bij?", "opties": ["nectar", "zand", "steentjes", "bladeren"], "goed": 0}, {"vraag": "Welke bloem plant je als bol in het najaar?", "opties": ["tulp", "zonnebloem", "klaver", "distel"], "goed": 0}, {"vraag": "Wat bouwt een vogel in de lente?", "opties": ["nest", "hol", "dam", "web"], "goed": 0}, {"vraag": "Wat valt er in april vaak?", "opties": ["regen", "sneeuw", "hagel", "mist"], "goed": 0}, {"vraag": "Welk dier huppelt dartel in de wei?", "opties": ["lam", "slak", "mol", "kreeft"], "goed": 0}];
  var TIJD = 90;
  var score = 0, nr = 0, klaar = false, rest = TIJD, begin = 0, klokTik = null;
  var doos = document.createElement("div");
  doos.style.cssText = "display:flex;flex-direction:column;gap:.6rem;align-items:center;";
  vlak.appendChild(doos);
  var teller = document.createElement("p"); teller.className = "klad";
  var vraag = document.createElement("p");
  vraag.style.cssText = "font-size:1.15rem;font-weight:600;text-align:center;max-width:26rem;margin:.3rem 0;";
  var klok = document.createElement("p"); klok.className = "klad";
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(2,minmax(120px,190px));gap:.6rem;";
  doos.appendChild(teller); doos.appendChild(vraag); doos.appendChild(klok); doos.appendChild(rooster);

  function toonVraag() {
    if (klaar || nr >= VRAGEN.length) return;
    var v = VRAGEN[nr];
    teller.textContent = "Vraag " + (nr + 1) + " van " + VRAGEN.length;
    vraag.textContent = v.vraag;
    var idx = v.opties.map(function (_, i) { return i; });
    idx.sort(function () { return Math.random() - 0.5; });
    rooster.innerHTML = "";
    idx.forEach(function (i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "min-height:52px;font-size:1rem;padding:.5rem;";
      b.textContent = v.opties[i];
      b.addEventListener("click", function () { antwoord(i === v.goed); });
      rooster.appendChild(b);
    });
  }
  function antwoord(goed) {
    if (klaar) return;
    if (goed) score += 10;
    Speelhal.bezig(score);
    nr += 1;
    if (nr >= VRAGEN.length) einde();
    else toonVraag();
  }
  function tik() {
    if (klaar) return;
    rest -= 1;
    klok.textContent = "Nog " + rest + " seconden";
    if (rest <= 0) einde();
  }
  function einde() {
    if (klaar) return;
    klaar = true;
    clearInterval(klokTik);
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, zetten: nr, gewonnen: score > 0, detail: nr + " vragen gedaan" });
  }
  function nieuw() {
    score = 0; nr = 0; klaar = false; rest = TIJD; begin = Date.now();
    if (klokTik) clearInterval(klokTik);
    klok.textContent = "Nog " + rest + " seconden";
    Speelhal.bezig(0);
    toonVraag();
    klokTik = setInterval(tik, 1000);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();