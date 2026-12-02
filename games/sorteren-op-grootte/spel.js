// Sorteren op grootte: tik de voorwerpen van klein naar groot.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var kader = document.createElement("div");
  kader.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px;width:100%";
  vlak.appendChild(kader);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var knopEl, items, volgorde_, spelerIdx, zetten_, score, klaar, start;
  function schud(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }

  function nieuw() {
    zetten_ = 0; score = 0; klaar = false; start = Date.now(); spelerIdx = 0;
    kader.innerHTML = ""; klad.textContent = ""; Speelhal.bezig(0);
    knopEl = document.createElement("div"); knopEl.style.cssText = "display:flex;gap:12px;flex-wrap:wrap;justify-content:center;align-items:flex-end";
    kader.appendChild(knopEl);
    items = [];
    var maten = [30, 45, 60, 75, 90, 105];
    maten.forEach(function (m) { items.push({ maat: m, kleur: "hsl(" + (m * 3 % 360) + ",70%,55%)" }); });
    volgorde_ = items.slice().sort(function (a, b) { return a.maat - b.maat; });
    schud(items).forEach(function (o) {
      var b = document.createElement("button"); b.className = "knopje klein";
      b.style.cssText += ";width:" + o.maat + "px;height:" + o.maat + "px;padding:0;border-radius:50%;background:" + o.kleur + ";border:2px solid #fff";
      b.setAttribute("aria-label", "cirkel");
      b.addEventListener("click", function () { tik(o, b); });
      knopEl.appendChild(b);
    });
  }
  function tik(o, b) {
    if (klaar || b.disabled) return;
    zetten_++;
    if (o === volgorde_[spelerIdx]) {
      b.disabled = true; b.style.opacity = ".45"; spelerIdx++; score += 10; Speelhal.bezig(score);
      if (spelerIdx >= volgorde_.length) einde();
    } else { klad.textContent = "Nee, pak de kleinste die nog over is."; }
  }
  function einde() {
    klaar = true; klad.textContent = "Mooi op grootte!";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - start, zetten: zetten_, gewonnen: true, detail: "gesorteerd in " + zetten_ + " tikken" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();