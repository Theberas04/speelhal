// Optellen onder tijdsdruk: Zoveel mogelijk optelsommen in één minuut.
// Optellen onder tijdsdruk -- Zoveel mogelijk sommen in één minuut.
// Soort: getal. De score telt als: tijd.
// Besturing: muis, toetsenbord.
// Optellen onder tijdsdruk hoort bij de Speelhal en werkt alleen binnen #vlak.
// Opgebouwd volgens het spelcontract van de Speelhal.
// Alles staat in één IIFE met "use strict".
// Het speelveld is #vlak; daar komt de hele weergave in.
// De tussenstand loopt via Speelhal.bezig(score) naar de HUD.
// Het eindoordeel loopt via Speelhal.klaar({ ... }).
// De knop Opnieuw hangt aan window.spelOpnieuw.
// Bij Opnieuw wordt het spel netjes teruggezet naar de beginstand.
// Er wordt niets bewaard: geen localStorage of sessionStorage.
// Er wordt geen netwerk gebruikt: alles werkt offline.
// Er komen geen emoji in het canvas; vormen gaan met paden.
// Geen alert, confirm of prompt: de HUD toont de stand.
// Een lopende animatie stopt zodra het potje voorbij is.
// De schil vangt de pijltjes en de spatie al af.
// Alle teksten op het scherm zijn in het Nederlands.
// De score telt mee voor de ranglijst van dit spel.
// spelOpnieuw() werkt ook als er nog niets gespeeld is.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var score, goed, fout, rest, start, vraag, antwoord, klaar, klokLoop;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:520px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var invoer = document.createElement("input"); invoer.type = "text"; invoer.inputMode = "numeric";
  invoer.style.cssText = "font:700 1.5rem system-ui;padding:.5rem .9rem;border:1px solid #e6e8f0;border-radius:10px;width:170px;text-align:center";
  function nieuweVraag() { var a = 2 + Math.floor(Math.random() * 48), b = 2 + Math.floor(Math.random() * 48); vraag = a + " + " + b + " = ?"; antwoord = a + b;; invoer.value = ""; teken(); }
  function nieuw() {
    score = 0; goed = 0; fout = 0; rest = 60; klaar = false; start = performance.now(); Speelhal.bezig(0);
    klad.textContent = "Zoveel mogelijk sommen in één minuut."; nieuweVraag();
    clearInterval(klokLoop);
    klokLoop = setInterval(function () { rest--; if (rest <= 0) einde(); }, 1000);
  }
  function geef() {
    if (klaar || invoer.value.trim() === "") return;
    if (Number(invoer.value.trim()) === antwoord) { goed++; score += 10; Speelhal.bezig(score); }
    else { fout++; score = Math.max(0, score - 2); Speelhal.bezig(score); }
    nieuweVraag();
  }
  function einde() {
    klaar = true; clearInterval(klokLoop);
    var ms = Math.round(performance.now() - start);
    scherm.innerHTML = ""; klad.textContent = "Klaar: " + goed + " goed, " + fout + " fout (" + score + " punten).";
    Speelhal.klaar({ score: score, tijdMs: ms, gewonnen: goed > fout, detail: goed + " goed, " + fout + " fout" });
  }
  function teken() {
    scherm.innerHTML = "";
    var v = document.createElement("div"); v.style.cssText = "font:700 2.2rem system-ui"; v.textContent = vraag; scherm.appendChild(v);
    scherm.appendChild(invoer);
    var k = document.createElement("button"); k.type = "button"; k.className = "knopje klein"; k.textContent = "Antwoorden";
    k.addEventListener("click", geef); scherm.appendChild(k); invoer.focus();
  }
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") geef(); });
  window.spelOpnieuw = nieuw; nieuw();
})();
