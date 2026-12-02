// Woordentrap: het lichaam. Kies het woord dat precies een letter langer is.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PAREN = [
    ["OOR", "DOOR"], ["ARM", "WARM"], ["OOG", "BOOG"], ["LIP", "CLIP"],
    ["RUG", "BRUG"], ["TAND", "STAND"], ["HAND", "HANDEL"], ["HAAR", "HAARD"]
  ];
  var DISTRACT = ["been", "voet", "knie", "wang", "neus", "ooglid", "schedel", "pols"];
  var AANTAL = 8;
  var score = 0, ronde = 0, klaar = false, wacht = false, begin = Date.now();

  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:14px;align-items:center;max-width:560px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function toon() {
    if (ronde >= AANTAL) return einde();
    var paar = PAREN[Math.floor(Math.random() * PAREN.length)];
    var kort = paar[0], lang = paar[1];
    var opties = [lang, kort];
    var poging = 0;
    while (opties.length < 4 && poging++ < 60) {
      var d = DISTRACT[Math.floor(Math.random() * DISTRACT.length)].toUpperCase();
      if (opties.indexOf(d) < 0) opties.push(d);
    }
    scherm.innerHTML = "";
    var kop = document.createElement("div");
    kop.style.cssText = "font-size:.95rem;color:#6b7280";
    kop.textContent = "Vraag " + (ronde + 1) + " van " + AANTAL;
    scherm.appendChild(kop);
    var vr = document.createElement("div");
    vr.style.cssText = "font:700 1.25rem system-ui;text-align:center";
    vr.textContent = "Welk woord is precies \u00e9\u00e9n letter langer dan \"" + kort + "\"?";
    scherm.appendChild(vr);
    var rij = document.createElement("div");
    rij.style.cssText = "display:flex;gap:12px;flex-wrap:wrap;justify-content:center";
    wacht = false;
    schud(opties).forEach(function (o) {
      var kn = document.createElement("button");
      kn.type = "button"; kn.className = "knopje klein";
      kn.style.cssText = "font:600 1.1rem system-ui;min-width:110px;min-height:60px";
      kn.textContent = o;
      kn.addEventListener("click", function () { kies(o, lang); });
      rij.appendChild(kn);
    });
    scherm.appendChild(rij);
  }

  function kies(gekozen, lang) {
    if (klaar || wacht) return;
    wacht = true;
    if (gekozen === lang) { score += 10; Speelhal.bezig(score); }
    ronde++;
    setTimeout(function () { if (!klaar) toon(); }, 350);
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, zetten: AANTAL,
      gewonnen: score >= 40, detail: (score / 10) + " van " + AANTAL + " goed" });
  }

  function nieuw() {
    score = 0; ronde = 0; klaar = false; begin = Date.now();
    Speelhal.bezig(0);
    toon();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
