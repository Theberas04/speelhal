// Quiz: tien meerkeuzevragen over het thema.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [{"vraag": "In welk seizoen vallen de bladeren?", "opties": ["herfst", "lente"], "goed": "herfst"}, {"vraag": "Wat heb je nodig in de regen?", "opties": ["een paraplu", "een parasol"], "goed": "een paraplu"}, {"vraag": "Wat groeit er in het bos met een hoed?", "opties": ["paddenstoel", "tulp"], "goed": "paddenstoel"}, {"vraag": "Welke kleur hebben de bladeren in de herfst?", "opties": ["oranje en bruin", "felgroen"], "goed": "oranje en bruin"}, {"vraag": "Welk dier verstopt nootjes in de herfst?", "opties": ["eekhoorn", "pinguïn"], "goed": "eekhoorn"}, {"vraag": "Wat ligt er onder de kastanjeboom?", "opties": ["kastanjes", "eieren"], "goed": "kastanjes"}, {"vraag": "Hoe is het weer in de herfst vaak?", "opties": ["regenachtig", "sneeuwachtig"], "goed": "regenachtig"}, {"vraag": "Wat waait er in de herfst door de bomen?", "opties": ["de wind", "de mist"], "goed": "de wind"}, {"vraag": "Wat draag je aan je voeten in de plassen?", "opties": ["laarzen", "sandalen"], "goed": "laarzen"}, {"vraag": "Welke vrucht is groot en oranje?", "opties": ["pompoen", "appel"], "goed": "pompoen"}];
  var kader = document.createElement("div");
  kader.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px;width:100%";
  vlak.appendChild(kader);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var vraagEl, optieEl, tellerEl;
  var nr = 0, goed = 0, klaar = false, start = 0;
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var tm = a[i]; a[i] = a[j]; a[j] = tm; } return a; }
  function nieuw() {
    nr = 0; goed = 0; klaar = false; start = Date.now();
    kader.innerHTML = ""; klad.textContent = "";
    vraagEl = document.createElement("div");
    vraagEl.style.cssText = "font:600 1.2rem system-ui;text-align:center;min-height:3rem;display:flex;align-items:center;justify-content:center;padding:0 .4rem";
    kader.appendChild(vraagEl);
    optieEl = document.createElement("div"); optieEl.style.cssText = "display:grid;gap:10px;width:100%";
    kader.appendChild(optieEl);
    tellerEl = document.createElement("div"); tellerEl.className = "klad"; kader.appendChild(tellerEl);
    Speelhal.bezig(0); toon();
  }
  function toon() {
    if (klaar) return;
    if (nr >= VRAGEN.length) return einde();
    var v = VRAGEN[nr];
    vraagEl.textContent = v.vraag;
    tellerEl.textContent = "vraag " + (nr + 1) + " van " + VRAGEN.length + " - goed: " + goed;
    optieEl.innerHTML = "";
    schud(v.opties).forEach(function (o) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein";
      b.style.cssText += ";min-height:2.9rem;font-size:1.05rem"; b.textContent = o;
      b.addEventListener("click", function () { kies(o === v.goed); });
      optieEl.appendChild(b);
    });
  }
  function kies(juist) {
    if (klaar) return;
    if (juist) { goed++; Speelhal.bezig(goed * 10); klad.textContent = "Goed!"; } else klad.textContent = "Helaas.";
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