// Reactiespel: links en rechts -- doe het tegenovergestelde van wat je ziet.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
    var kader=document.createElement("div");
  kader.style.cssText="display:flex;flex-direction:column;gap:12px;align-items:center;max-width:600px;width:100%";
  vlak.appendChild(kader);
  var klad=document.createElement("p"); klad.className="klad"; vlak.appendChild(klad);

  var pijlEl, knopEl, getoond, zetten_, fout, score, klaar, start, rondeNr;
  function nieuw() {
    rondeNr = 0; zetten_ = 0; fout = 0; score = 0; klaar = false; start = Date.now();
    kader.innerHTML = ""; klad.textContent = ""; Speelhal.bezig(0);
    pijlEl = document.createElement("div"); pijlEl.style.cssText = "width:0;height:0;margin:1rem 0;min-height:80px";
    knopEl = document.createElement("div"); knopEl.style.cssText = "display:flex;gap:14px;justify-content:center";
    var bl = document.createElement("button"); bl.className = "knopje klein"; bl.textContent = "links"; bl.style.cssText += ";min-width:7rem;min-height:3.2rem;font-size:1.1rem";
    bl.addEventListener("click", function () { klik("links"); });
    var br = document.createElement("button"); br.className = "knopje klein"; br.textContent = "rechts"; br.style.cssText += ";min-width:7rem;min-height:3.2rem;font-size:1.1rem";
    br.addEventListener("click", function () { klik("rechts"); });
    knopEl.appendChild(bl); knopEl.appendChild(br);
    kader.appendChild(pijlEl); kader.appendChild(knopEl);
    ronde();
  }
  function ronde() {
    if (rondeNr >= 10) return einde();
    rondeNr++;
    getoond = Math.random() < 0.5 ? "links" : "rechts";
    pijlEl.style.cssText = "width:120px;height:80px;background:#2563eb;margin:1rem 0;" + (getoond === "links" ? "clip-path:polygon(0 50%,60% 10%,60% 35%,100% 35%,100% 65%,60% 65%,60% 90%);" : "clip-path:polygon(100% 50%,40% 10%,40% 35%,0 35%,0 65%,40% 65%,40% 90%);");
    klad.textContent = "Doe het tegenovergestelde: de pijl wijst " + getoond + ".";
  }
  function klik(keuze) {
    if (klaar) return;
    zetten_++;
    var verwacht = getoond === "links" ? "rechts" : "links";
    if (keuze === verwacht) { score += 10; Speelhal.bezig(score); klad.textContent = "Goed!"; setTimeout(ronde, 220); }
    else { fout++; klad.textContent = "Nee, je moest " + verwacht + " kiezen."; }
  }
  function einde() {
    klaar = true; pijlEl.style.cssText = "min-height:80px"; knopEl.innerHTML = "";
    klad.textContent = "Klaar: " + (10 - fout) + " goed.";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - start, zetten: zetten_, gewonnen: fout <= 3, detail: fout + " fouten" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();