// Zoek de paren in een wirwar: vind de twee gelijke voorwerpen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUREN = ["#2563eb", "#0f9d58", "#f59e0b", "#c0272d", "#7c3aed", "#0e7490", "#b45309", "#111827"];
  var kader = document.createElement("div");
  kader.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px;width:100%";
  vlak.appendChild(kader);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var veldEl, items, eerste, zetten_, score, klaar, start, rondeNr;
  function schud(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }

  function nieuw() {
    rondeNr = 0; zetten_ = 0; score = 0; klaar = false; start = Date.now();
    kader.innerHTML = ""; klad.textContent = ""; Speelhal.bezig(0);
    veldEl = document.createElement("div");
    veldEl.style.cssText = "display:flex;gap:14px;flex-wrap:wrap;justify-content:center;align-items:center;max-width:460px";
    kader.appendChild(veldEl);
    ronde();
  }
  function ronde() {
    if (rondeNr >= 3) return einde();
    rondeNr++; eerste = null;
    var kleuren = schud(KLEUREN).slice(0, 6);
    var dubbel = kleuren[Math.floor(Math.random() * kleuren.length)];
    var lijst = kleuren.concat([dubbel]);
    veldEl.innerHTML = "";
    schud(lijst).forEach(function (c) {
      var b = document.createElement("button"); b.className = "knopje klein";
      b.style.cssText += ";width:60px;height:60px;padding:0;border-radius:50%;background:" + c + ";border:2px solid #fff;transition:transform .1s";
      b.dataset.kleur = c;
      b.addEventListener("click", function () { klik(b); });
      veldEl.appendChild(b);
    });
    klad.textContent = "Ronde " + rondeNr + ": tik de twee gelijke aan.";
  }
  function klik(b) {
    if (klaar || b.disabled || b === eerste) return;
    zetten_++; Speelhal.bezig(score);
    if (!eerste) { eerste = b; b.style.transform = "scale(1.15)"; return; }
    if (b.dataset.kleur === eerste.dataset.kleur) {
      eerste.disabled = true; b.disabled = true; eerste.style.transform = ""; eerste.style.opacity = ".45"; b.style.opacity = ".45";
      eerste = null; score += 10; Speelhal.bezig(score); klad.textContent = "Gevonden!";
      ronde();
    } else {
      eerste.style.transform = ""; eerste = b; b.style.transform = "scale(1.15)";
      klad.textContent = "Niet gelijk, probeer opnieuw.";
    }
  }
  function einde() {
    klaar = true; veldEl.innerHTML = ""; klad.textContent = "Alle paren gevonden!";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - start, zetten: zetten_, gewonnen: true, detail: "3 paren gevonden in " + zetten_ + " tikken" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();