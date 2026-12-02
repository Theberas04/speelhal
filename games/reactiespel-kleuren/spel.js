// Reactiespel: kleuren -- klik op de genoemde kleur.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
    var kader=document.createElement("div");
  kader.style.cssText="display:flex;flex-direction:column;gap:12px;align-items:center;max-width:600px;width:100%";
  vlak.appendChild(kader);
  var klad=document.createElement("p"); klad.className="klad"; vlak.appendChild(klad);

  var KLEUREN = [{ n: "rood", c: "#c0272d" }, { n: "blauw", c: "#2563eb" }, { n: "groen", c: "#0f9d58" }, { n: "geel", c: "#f59e0b" }];
  var woordEl, knopEl, doel, zetten_, fout, score, klaar, start, rondeNr;
  function schud(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function nieuw() {
    rondeNr = 0; zetten_ = 0; fout = 0; score = 0; klaar = false; start = Date.now();
    kader.innerHTML = ""; klad.textContent = ""; Speelhal.bezig(0);
    woordEl = document.createElement("div"); woordEl.style.cssText = "font:800 2.4rem system-ui;min-height:3rem;text-align:center;text-transform:uppercase";
    knopEl = document.createElement("div"); knopEl.style.cssText = "display:flex;gap:12px;justify-content:center;flex-wrap:wrap";
    kader.appendChild(woordEl); kader.appendChild(knopEl);
    ronde();
  }
  function ronde() {
    if (rondeNr >= 8) return einde();
    rondeNr++;
    doel = KLEUREN[Math.floor(Math.random() * KLEUREN.length)];
    var inkt = KLEUREN[Math.floor(Math.random() * KLEUREN.length)];
    woordEl.textContent = doel.n; woordEl.style.color = inkt.c;
    knopEl.innerHTML = "";
    schud(KLEUREN).forEach(function (k) {
      var b = document.createElement("button"); b.className = "knopje klein";
      b.style.cssText += ";width:70px;height:70px;padding:0;border-radius:50%;background:" + k.c + ";border:3px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.15)";
      b.setAttribute("aria-label", k.n);
      b.dataset.naam = k.n;
      b.addEventListener("click", function () { klik(k.n); });
      knopEl.appendChild(b);
    });
    klad.textContent = "Klik op de cirkel met de genoemde kleur (let op: het woord is anders gekleurd!).";
  }
  function klik(naam) {
    if (klaar) return;
    zetten_++;
    if (naam === doel.n) { score += 10; Speelhal.bezig(score); klad.textContent = "Goed!"; setTimeout(ronde, 250); }
    else { fout++; score = Math.max(0, score - 5); klad.textContent = "Mis, dat is " + naam + "."; }
  }
  function einde() {
    klaar = true; woordEl.textContent = ""; knopEl.innerHTML = "";
    klad.textContent = "Klaar: " + (8 - fout) + " goed.";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - start, zetten: zetten_, gewonnen: fout <= 2, detail: fout + " fouten" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();