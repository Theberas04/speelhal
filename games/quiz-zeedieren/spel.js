// Quiz Quiz: zeedieren: tien meerkeuzevragen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [{"vraag": "Welk zeedier is het grootste dier op aarde?", "opties": ["walvis", "haai", "dolfijn", "orka"], "goed": 0}, {"vraag": "Hoeveel armen heeft een octopus?", "opties": ["acht", "zes", "vier", "tien"], "goed": 0}, {"vraag": "Welk zeedier is een slim zoogdier dat springt?", "opties": ["dolfijn", "krab", "kwal", "mossel"], "goed": 0}, {"vraag": "Welk zeedier heeft scharen?", "opties": ["krab", "zeester", "zeehond", "kwal"], "goed": 0}, {"vraag": "Waarvan is koraal gemaakt?", "opties": ["kleine diertjes", "steen", "planten", "zand"], "goed": 0}, {"vraag": "Welk zeedier heeft vijf armen in een ster?", "opties": ["zeester", "zee-egel", "zeeanemoon", "inktvis"], "goed": 0}, {"vraag": "Welk zeedier heeft een krulstaart en een lange snuit?", "opties": ["zeepaardje", "kwal", "rog", "mossel"], "goed": 0}, {"vraag": "Welk zeedier heeft tentakels die kunnen prikken?", "opties": ["kwal", "mossel", "zeehond", "krab"], "goed": 0}, {"vraag": "Wat eet een walvis vooral?", "opties": ["kleine diertjes", "zeewier", "stenen", "hout"], "goed": 0}, {"vraag": "Welk zeedier spuit inkt om te ontsnappen?", "opties": ["inktvis", "zeester", "krab", "zeepaardje"], "goed": 0}];
  var TIJD = 120;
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