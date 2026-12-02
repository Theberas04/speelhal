// Lettergrepen: kleding -- tik de lettergrepen in de juiste volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [["spijkerbroek", ["spij", "ker", "broek"]], ["regenjas", ["re", "gen", "jas"]],
    ["handschoen", ["hand", "schoen"]], ["overhemd", ["o", "ver", "hemd"]], ["zwembroek", ["zwem", "broek"]],
    ["kamerjas", ["ka", "mer", "jas"]], ["badpak", ["bad", "pak"]], ["pyjama", ["py", "ja", "ma"]],
    ["sokken", ["sok", "ken"]], ["laarzen", ["laar", "zen"]], ["blouse", ["blou", "se"]], ["mantel", ["man", "tel"]]];
  var kader = document.createElement("div");
  kader.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px;width:100%";
  vlak.appendChild(kader);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var doelEl, tegelEl, ronde, woord, lettergrepen_, stap, score, goed, klaar, start, bezig;
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuw() {
    score = 0; goed = 0; klaar = false; start = Date.now(); bezig = false;
    ronde = schud(WOORDEN).slice(0, 8);
    kader.innerHTML = ""; klad.textContent = ""; Speelhal.bezig(0);
    doelEl = document.createElement("div");
    doelEl.style.cssText = "font:700 1.7rem system-ui;letter-spacing:.1rem;text-align:center;min-height:2.4rem;color:#2563eb";
    tegelEl = document.createElement("div"); tegelEl.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;justify-content:center";
    kader.appendChild(doelEl); kader.appendChild(tegelEl);
    volgend();
  }
  function volgend() {
    if (!ronde.length) return einde();
    var paar = ronde.shift();
    woord = paar[0]; lettergrepen_ = paar[1]; stap = 0; bezig = false;
    doelEl.textContent = ""; tegelEl.innerHTML = "";
    schud(lettergrepen_).forEach(function (s) {
      var b = document.createElement("button"); b.className = "knopje klein"; b.textContent = s;
      b.style.cssText += ";min-width:3.6rem;min-height:2.8rem;font-size:1.1rem";
      b.addEventListener("click", function () { tik(s); });
      tegelEl.appendChild(b);
    });
    klad.textContent = "Maak het woord met " + lettergrepen_.length + " lettergrepen.";
  }
  function tik(s) {
    if (klaar || bezig) return;
    if (s === lettergrepen_[stap]) {
      stap++; doelEl.textContent = lettergrepen_.slice(0, stap).join("");
      if (stap >= lettergrepen_.length) {
        bezig = true; score += 10; goed++; Speelhal.bezig(score); klad.textContent = "Goed!";
        setTimeout(volgend, 300);
      }
    } else { klad.textContent = "Nee, dat klopt nog niet."; }
  }
  function einde() {
    klaar = true; kader.innerHTML = ""; klad.textContent = "Klaar: " + goed + " woorden.";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - start, zetten: goed, gewonnen: goed >= 5, detail: goed + " woorden gemaakt" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();