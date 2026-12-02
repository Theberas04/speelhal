// Wat hoort er niet bij: kies het woord dat niet in het rijtje past.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [{"vraag": "Welk woord hoort niet bij de zomer?", "opties": ["strand", "zon", "sneeuw"], "goed": "sneeuw"}, {"vraag": "Welk woord hoort niet bij de zomer?", "opties": ["zwemmen", "ijsje", "schaatsen"], "goed": "schaatsen"}, {"vraag": "Welk woord hoort niet bij de zomer?", "opties": ["zeilboot", "wanten", "vlieger"], "goed": "wanten"}, {"vraag": "Welk woord hoort niet bij de zomer?", "opties": ["limonade", "chocolademelk", "water"], "goed": "chocolademelk"}, {"vraag": "Welk woord hoort niet bij de zomer?", "opties": ["parasol", "sjaal", "zonnebril"], "goed": "sjaal"}, {"vraag": "Welk woord hoort niet bij de zomer?", "opties": ["schelp", "dennenappel", "krab"], "goed": "dennenappel"}, {"vraag": "Welk woord hoort niet bij de zomer?", "opties": ["kerstboom", "strandbal", "picknick"], "goed": "kerstboom"}, {"vraag": "Welk woord hoort niet bij de zomer?", "opties": ["mug", "wesp", "pinguïn"], "goed": "pinguïn"}, {"vraag": "Welk woord hoort niet bij de zomer?", "opties": ["pool", "strand", "zee"], "goed": "pool"}, {"vraag": "Welk woord hoort niet bij de zomer?", "opties": ["warme trui", "zonnehoed", "zwembroek"], "goed": "warme trui"}];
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
    if (juist) { goed++; Speelhal.bezig(goed * 10); klad.textContent = "Goed!"; } else klad.textContent = "Helaas, het juiste antwoord was " + VRAGEN[nr].goed + ".";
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