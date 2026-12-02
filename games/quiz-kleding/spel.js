// Quiz: kleding: Tien meerkeuzevragen over kleding.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [{"vraag": "Wat draag je aan je voeten?", "opties": ["sokken", "muts", "riem"], "goed": "sokken"}, {"vraag": "Wat zet je op je hoofd?", "opties": ["muts", "sok", "sjaal"], "goed": "muts"}, {"vraag": "Waar steek je je handen in als het koud is?", "opties": ["handschoenen", "laarzen", "broek"], "goed": "handschoenen"}, {"vraag": "Wat draag je om je nek?", "opties": ["sjaal", "riem", "sok"], "goed": "sjaal"}, {"vraag": "Wat houdt een broek op zijn plaats?", "opties": ["riem", "das", "muts"], "goed": "riem"}, {"vraag": "Wat draag je als het regent?", "opties": ["regenjas", "zwembroek", "pyjama"], "goed": "regenjas"}, {"vraag": "Waar slaap je in?", "opties": ["pyjama", "spijkerbroek", "jas"], "goed": "pyjama"}, {"vraag": "Wat draag je aan je benen?", "opties": ["broek", "muts", "das"], "goed": "broek"}, {"vraag": "Welk kledingstuk draag je over je hemd?", "opties": ["trui", "sok", "riem"], "goed": "trui"}, {"vraag": "Wat draag je bij het zwemmen?", "opties": ["zwembroek", "regenjas", "sokken"], "goed": "zwembroek"}];
  var kader = document.createElement("div");
  kader.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px;width:100%";
  vlak.appendChild(kader);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var vraagEl, optieEl, tellerEl;
  var nr = 0, goed = 0, klaar = false, start = 0;

  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuw() {
    nr = 0; goed = 0; klaar = false; start = Date.now();
    kader.innerHTML = ""; klad.textContent = "";
    vraagEl = document.createElement("div");
    vraagEl.style.cssText = "font:600 1.2rem system-ui;text-align:center;min-height:3rem;display:flex;align-items:center;justify-content:center;padding:0 .4rem";
    kader.appendChild(vraagEl);
    optieEl = document.createElement("div");
    optieEl.style.cssText = "display:grid;gap:10px;width:100%";
    kader.appendChild(optieEl);
    tellerEl = document.createElement("div"); tellerEl.className = "klad"; kader.appendChild(tellerEl);
    Speelhal.bezig(0);
    toon();
  }
  function toon() {
    if (klaar) return;
    if (nr >= VRAGEN.length) return einde();
    var v = VRAGEN[nr];
    vraagEl.textContent = v.vraag;
    tellerEl.textContent = "vraag " + (nr + 1) + " van " + VRAGEN.length + " -- goed: " + goed;
    optieEl.innerHTML = "";
    schud(v.opties).forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText += ";min-height:2.9rem;font-size:1.05rem";
      b.textContent = o;
      b.addEventListener("click", function () { kies(o === v.goed); });
      optieEl.appendChild(b);
    });
  }
  function kies(juist) {
    if (klaar) return;
    if (juist) { goed++; Speelhal.bezig(goed * 10); klad.textContent = "Goed!"; }
    else klad.textContent = "Helaas.";
    nr++; toon();
  }
  function einde() {
    klaar = true; kader.innerHTML = "";
    klad.textContent = "Klaar: " + goed + " van " + VRAGEN.length + " goed.";
    Speelhal.klaar({ score: goed * 10, tijdMs: Date.now() - start, zetten: nr, gewonnen: goed >= 6,
      detail: goed + " van " + VRAGEN.length + " goed" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();