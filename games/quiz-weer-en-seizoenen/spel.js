// Quiz: weer en seizoenen. Tien meerkeuzevragen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [{"vraag": "In welk seizoen valt er vaak sneeuw?", "opties": ["winter", "zomer", "lente", "herfst"], "goed": 0}, {"vraag": "Wat zie je aan de lucht na regen en zonneschijn?", "opties": ["een regenboog", "een wolk", "sneeuw", "mist"], "goed": 0}, {"vraag": "Hoeveel seizoenen heeft een jaar?", "opties": ["vier", "twee", "drie", "zes"], "goed": 0}, {"vraag": "Wat heb je nodig als het regent?", "opties": ["een paraplu", "een zonnebril", "een sjaal", "een handdoek"], "goed": 0}, {"vraag": "Wat valt er uit de lucht bij hagel?", "opties": ["ijskorrels", "bladeren", "zand", "zaadjes"], "goed": 0}, {"vraag": "In welk seizoen bloeien de bloemen het meest?", "opties": ["lente", "herfst", "winter", "nacht"], "goed": 0}, {"vraag": "Wat is een ander woord voor heel harde wind?", "opties": ["storm", "briesje", "dauw", "wolk"], "goed": 0}, {"vraag": "Wat is de warmste periode van het jaar?", "opties": ["de zomer", "de winter", "de herfst", "de lente"], "goed": 0}, {"vraag": "Waarvan is sneeuw gemaakt?", "opties": ["water", "zand", "papier", "steen"], "goed": 0}, {"vraag": "Wat meet een thermometer?", "opties": ["de temperatuur", "de regen", "de wind", "de tijd"], "goed": 0}];
  var TIJD = 60;
  var score = 0, nr = 0, klaar = false, rest = TIJD, begin = 0, klokTik = null;

  var doos = document.createElement("div");
  doos.style.cssText = "display:flex;flex-direction:column;gap:.6rem;align-items:center;";
  vlak.appendChild(doos);
  var teller = document.createElement("p");
  teller.className = "klad";
  var vraag = document.createElement("p");
  vraag.style.cssText = "font-size:1.15rem;font-weight:600;text-align:center;max-width:26rem;margin:.3rem 0;";
  var klok = document.createElement("p");
  klok.className = "klad";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(2,minmax(120px,190px));gap:.6rem;";
  doos.appendChild(teller);
  doos.appendChild(vraag);
  doos.appendChild(klok);
  doos.appendChild(rooster);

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
      b.type = "button";
      b.className = "knopje klein";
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
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, zetten: nr, gewonnen: score > 0,
      detail: nr + " vragen gedaan" });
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
