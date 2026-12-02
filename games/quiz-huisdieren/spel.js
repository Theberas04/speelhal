// Quiz: huisdieren -- tien meerkeuzevragen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [{"vraag": "Welk dier blaft?", "opties": ["hond", "kat", "vis", "papegaai"], "goed": 0}, {"vraag": "Welk dier spint en miauwt?", "opties": ["kat", "hond", "konijn", "hamster"], "goed": 0}, {"vraag": "Welk dier woont graag in een aquarium?", "opties": ["goudvis", "konijn", "hond", "kat"], "goed": 0}, {"vraag": "Welk dier heeft lange oren en een staartje?", "opties": ["konijn", "schildpad", "parkiet", "hamster"], "goed": 0}, {"vraag": "Wat geef je een konijn te eten?", "opties": ["wortel", "vlees", "kaas", "brood"], "goed": 0}, {"vraag": "Welk dier draagt een hard schild?", "opties": ["schildpad", "poes", "kanarie", "cavia"], "goed": 0}, {"vraag": "Waar slaapt een hond graag in?", "opties": ["mand", "aquarium", "nest", "kooi"], "goed": 0}, {"vraag": "Welk dier zingt en is geel?", "opties": ["kanarie", "slang", "goudvis", "muis"], "goed": 0}, {"vraag": "Wat gebruik je om een hond uit te laten?", "opties": ["riem", "net", "hengel", "schep"], "goed": 0}, {"vraag": "Wie helpt een ziek huisdier?", "opties": ["dierenarts", "bakker", "piloot", "kapper"], "goed": 0}];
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