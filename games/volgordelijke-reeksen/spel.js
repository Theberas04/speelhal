// Volgordelijke reeksen: zet de kaartjes van klein naar groot.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var kader = document.createElement("div");
  kader.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px;width:100%";
  vlak.appendChild(kader);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var knopEl, cijfers, volgorde_, spelerIdx, zetten_, score, klaar, start;
  function schud(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }

  function nieuw() {
    zetten_ = 0; score = 0; klaar = false; start = Date.now(); spelerIdx = 0;
    kader.innerHTML = ""; klad.textContent = ""; Speelhal.bezig(0);
    knopEl = document.createElement("div"); knopEl.style.cssText = "display:flex;gap:10px;flex-wrap:wrap;justify-content:center";
    kader.appendChild(knopEl);
    cijfers = [];
    while (cijfers.length < 6) { var n = 1 + Math.floor(Math.random() * 99); if (cijfers.indexOf(n) < 0) cijfers.push(n); }
    volgorde_ = cijfers.slice().sort(function (a, b) { return a - b; });
    schud(cijfers).forEach(function (n) {
      var b = document.createElement("button"); b.className = "knopje klein"; b.textContent = n;
      b.style.cssText += ";min-width:3.4rem;min-height:3.4rem;font-size:1.3rem;font-weight:700";
      b.addEventListener("click", function () { tik(n, b); });
      knopEl.appendChild(b);
    });
  }
  function tik(n, b) {
    if (klaar || b.disabled) return;
    zetten_++;
    if (n === volgorde_[spelerIdx]) {
      b.disabled = true; b.style.background = "#d1fae5"; spelerIdx++; score += 10; Speelhal.bezig(score);
      if (spelerIdx >= volgorde_.length) einde();
    } else { klad.textContent = "Nee, zoek het kleinste dat nog over is."; }
  }
  function einde() {
    klaar = true; klad.textContent = "Goed op volgorde!";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - start, zetten: zetten_, gewonnen: true, detail: "reeks gesorteerd in " + zetten_ + " tikken" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();