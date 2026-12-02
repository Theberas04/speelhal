// Rekenslang: volg de reeks en vind het ontbrekende getal.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var kader = document.createElement("div");
  kader.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px;width:100%";
  vlak.appendChild(kader);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var reeksEl, optieEl, juiste, zetten_, score, klaar, start, rondeNr, antwoord;
  function schud(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }

  function nieuw() {
    rondeNr = 0; zetten_ = 0; score = 0; klaar = false; start = Date.now();
    kader.innerHTML = ""; klad.textContent = ""; Speelhal.bezig(0);
    reeksEl = document.createElement("div");
    reeksEl.style.cssText = "font:700 1.7rem system-ui;letter-spacing:.2rem;text-align:center;min-height:2.6rem";
    optieEl = document.createElement("div"); optieEl.style.cssText = "display:flex;gap:10px;flex-wrap:wrap;justify-content:center";
    kader.appendChild(reeksEl); kader.appendChild(optieEl);
    ronde();
  }
  function ronde() {
    if (rondeNr >= 5) return einde();
    rondeNr++;
    var start0 = 1 + Math.floor(Math.random() * 9);
    var stap = 1 + Math.floor(Math.random() * 6);
    var reeks = [];
    for (var i = 0; i < 6; i++) reeks.push(start0 + i * stap);
    var gat = 1 + Math.floor(Math.random() * 4);
    antwoord = reeks[gat];
    var opties = [antwoord];
    while (opties.length < 3) { var k = antwoord + (Math.floor(Math.random() * 7) - 3); if (k !== antwoord && opties.indexOf(k) < 0 && k > 0) opties.push(k); }
    reeksEl.textContent = reeks.map(function (v, i) { return i === gat ? "?" : v; }).join("  ");
    optieEl.innerHTML = "";
    juiste = -1;
    schud(opties).forEach(function (o) {
      var b = document.createElement("button"); b.className = "knopje klein"; b.textContent = o;
      b.style.cssText += ";min-width:3.4rem;min-height:3rem;font-size:1.2rem";
      b.addEventListener("click", function () { kies(o); });
      optieEl.appendChild(b);
    });
    klad.textContent = "Welk getal hoort op de plaats van het vraagteken?";
  }
  function kies(o) {
    if (klaar) return;
    zetten_++;
    if (o === antwoord) { score += 10; Speelhal.bezig(score); klad.textContent = "Goed!"; setTimeout(ronde, 250); }
    else klad.textContent = "Helaas, dat klopt niet.";
  }
  function einde() {
    klaar = true; reeksEl.textContent = ""; optieEl.innerHTML = ""; klad.textContent = "Klaar: reeksen voltooid.";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - start, zetten: zetten_, gewonnen: true, detail: "5 reeksen in " + zetten_ + " pogingen" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();