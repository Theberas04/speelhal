// Zinnen maken: zet de woorden in de goede volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ZINNEN = ["ik doe mijn wanten aan als het koud is", "de kinderen maken een pop van sneeuw", "wij schaatsen op de bevroren ijsbaan", "papa zet de kerstboom in de kamer", "mijn sjaal houdt mijn hals warm", "de sneeuw valt zachtjes naar beneden", "wij gaan sleeën van de hoge heuvel", "ik drink warme chocolademelk bij de haard"];
  var kader = document.createElement("div");
  kader.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:600px;width:100%";
  vlak.appendChild(kader);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var bouwEl, woordEl, ronde, zin, gekozen, score, goed, klaar, start;
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var tm = a[i]; a[i] = a[j]; a[j] = tm; } return a; }
  function nieuw() {
    score = 0; goed = 0; klaar = false; start = Date.now();
    ronde = schud(ZINNEN).slice(0, 8);
    kader.innerHTML = ""; klad.textContent = ""; Speelhal.bezig(0);
    bouwEl = document.createElement("div");
    bouwEl.style.cssText = "font:600 1.15rem system-ui;text-align:center;min-height:3rem;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:.3rem;padding:.3rem";
    woordEl = document.createElement("div"); woordEl.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;justify-content:center";
    kader.appendChild(bouwEl); kader.appendChild(woordEl);
    volgend();
  }
  function volgend() {
    if (!ronde.length) return einde();
    zin = ronde.shift(); gekozen = []; bouwEl.textContent = ""; woordEl.innerHTML = "";
    schud(zin.split(" ")).forEach(function (w) {
      var b = document.createElement("button"); b.className = "knopje klein"; b.textContent = w;
      b.style.cssText += ";min-height:2.6rem;font-size:1rem";
      b.addEventListener("click", function () { kies(w, b); });
      woordEl.appendChild(b);
    });
    klad.textContent = "Tik de woorden in de goede volgorde.";
  }
  function kies(w, b) {
    if (klaar || b.disabled) return;
    gekozen.push(w); b.disabled = true; b.style.opacity = ".4"; bouwEl.textContent = gekozen.join(" ");
    var woorden = zin.split(" ");
    if (gekozen.length === woorden.length) {
      if (gekozen.join(" ") === zin) { score += 10; goed++; Speelhal.bezig(score); klad.textContent = "Goed!"; setTimeout(volgend, 300); }
      else { klad.textContent = "Nog niet goed; probeer opnieuw."; gekozen = []; bouwEl.textContent = ""; herstel(); }
    }
  }
  function herstel() { Array.prototype.forEach.call(woordEl.children, function (b) { b.disabled = false; b.style.opacity = "1"; }); }
  function einde() {
    klaar = true; kader.innerHTML = ""; klad.textContent = "Klaar: " + goed + " zinnen.";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - start, zetten: goed, gewonnen: goed >= 5, detail: goed + " zinnen goed" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();