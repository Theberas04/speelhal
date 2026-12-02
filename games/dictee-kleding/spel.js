// Dictee: kleding -- het woord flitst even voorbij, typ het daarna na.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["sjaal", "muts", "laars", "sokken", "regenjas", "handschoen", "trui", "blouse",
    "pyjama", "riem", "rok", "jurk", "broek", "overhemd", "zwembroek"];
  var kader = document.createElement("div");
  kader.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:520px;width:100%";
  vlak.appendChild(kader);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var woordEl, invoer, flits = 0, ronde, woord, score, gevonden, klaar, start;
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function spreek(w) { try { if (window.speechSynthesis && window.SpeechSynthesisUtterance) { var u = new SpeechSynthesisUtterance(w); u.lang = "nl-NL"; speechSynthesis.speak(u); } } catch (e) {} }

  function nieuw() {
    score = 0; gevonden = 0; klaar = false; start = Date.now(); clearTimeout(flits);
    ronde = schud(WOORDEN).slice(0, 10);
    kader.innerHTML = ""; klad.textContent = ""; Speelhal.bezig(0);
    woordEl = document.createElement("div");
    woordEl.style.cssText = "font:700 2rem system-ui;min-height:2.6rem;text-align:center";
    invoer = document.createElement("input");
    invoer.type = "text"; invoer.autocapitalize = "off";
    invoer.style.cssText = "font:600 1.3rem system-ui;padding:.5rem .8rem;border:1px solid #e6e8f0;border-radius:10px;text-align:center;width:13rem";
    invoer.placeholder = "typ het woord";
    var startKnop = document.createElement("button");
    startKnop.className = "knopje klein"; startKnop.textContent = "Start dictee";
    startKnop.style.cssText += ";min-height:3rem;font-size:1.05rem";
    startKnop.addEventListener("click", function () {
      kader.innerHTML = "";
      var knop = document.createElement("button"); knop.className = "knopje klein"; knop.textContent = "Klaar";
      knop.addEventListener("click", beoordeel);
      kader.appendChild(woordEl); kader.appendChild(invoer); kader.appendChild(knop);
      volgende();
    });
    kader.appendChild(startKnop);
  }
  function volgende() {
    if (!ronde.length) return einde();
    woord = ronde.shift(); invoer.value = "";
    klad.textContent = "Kijk goed naar het woord...";
    woordEl.textContent = woord; spreek(woord);
    flits = setTimeout(function () {
      woordEl.textContent = "\u2026";
      klad.textContent = "Typ het woord dat je zag.";
      if (invoer.focus) { try { invoer.focus(); } catch (e) {} }
    }, 1400);
  }
  function beoordeel() {
    if (klaar || !woord) return;
    if (invoer.value.trim().toLowerCase() === woord) { score += 10; gevonden++; Speelhal.bezig(score); klad.textContent = "Goed!"; }
    else klad.textContent = "Helaas, het was " + woord + ".";
    volgende();
  }
  function einde() {
    klaar = true; kader.innerHTML = "";
    klad.textContent = "Klaar: " + gevonden + " van 10 goed.";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - start, zetten: gevonden, gewonnen: gevonden >= 6, detail: gevonden + " woorden goed" });
  }
  invoer = { addEventListener: function () {} };  // tijdelijke placeholder tot nieuw() loopt
  window.spelOpnieuw = nieuw;
  nieuw();
})();