// Vermenigvuldigen met grote getallen: Tien sommen met twee cijferige getallen.
// Vermenigvuldigen met grote getallen -- Tweecijferig keer tweecijferig.
// Soort: getal. De score telt als: punten.
// Besturing: muis, toetsenbord.
// Vermenigvuldigen met grote getallen hoort bij de Speelhal en werkt alleen binnen #vlak.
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
// Knoppen krijgen de klassenaam 'knopje'.
// Kleine knoppen krijgen daarbij ook 'klein'.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var score, goed, fout, gedaan, vraag, antwoord, klaar;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:520px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var invoer = document.createElement("input"); invoer.type = "text"; invoer.inputMode = "numeric";
  invoer.style.cssText = "font:700 1.5rem system-ui;padding:.5rem .9rem;border:1px solid #e6e8f0;border-radius:10px;width:170px;text-align:center";
  function nieuweVraag() {
    var a = 10 + Math.floor(Math.random() * 90), b = 10 + Math.floor(Math.random() * 90);
    vraag = a + " x " + b + " = ?"; antwoord = a * b; invoer.value = "";
    teken();
  }
  function nieuw() { score = 0; goed = 0; fout = 0; gedaan = 0; klaar = false; Speelhal.bezig(0);
    klad.textContent = "Tien sommen met twee cijferige getallen."; nieuweVraag(); }
  function geef() {
    if (klaar || invoer.value.trim() === "") return;
    gedaan++;
    if (Number(invoer.value.trim()) === antwoord) { goed++; score += 10; Speelhal.bezig(score); }
    else { fout++; score = Math.max(0, score - 3); Speelhal.bezig(score); }
    if (gedaan >= 10) return einde();
    nieuweVraag();
  }
  function einde() { klaar = true; scherm.innerHTML = ""; klad.textContent = "Klaar: " + goed + " van 10 goed (" + score + " punten).";
    Speelhal.klaar({ score: score, gewonnen: goed >= 5, detail: goed + " van 10 goed" }); }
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
