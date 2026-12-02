// Kassie-zes (het knobbelspel): drie dobbelstenen. Je moet achtereenvolgens een
// 4, een 1 en een 6 gooien en die stenen apart leggen. Je telt het aantal
// worpen; hoe minder, hoe beter.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var DOELEN = [4, 1, 6], MAX_WORPEN = 60;

  function hou(dobbel, gehouden, doelIdx) {
    var g = gehouden.slice(), gevonden, i;
    while (doelIdx < 3) {
      gevonden = -1;
      for (i = 0; i < dobbel.length; i++) if (!g[i] && dobbel[i] === DOELEN[doelIdx]) { gevonden = i; break; }
      if (gevonden < 0) break;
      g[gevonden] = true; doelIdx++;
    }
    return { gehouden: g, doelIdx: doelIdx };
  }

  var dobbel, gehouden, doelIdx, worpen, klaar, begin;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:.8rem;align-items:center;max-width:520px;text-align:center;";
  var dobEl = document.createElement("div");
  dobEl.style.cssText = "display:flex;gap:.6rem;justify-content:center;";
  var knoppen = document.createElement("div");
  knoppen.style.cssText = "display:flex;gap:.6rem;flex-wrap:wrap;justify-content:center;";
  var klad = document.createElement("p");
  klad.className = "klad";
  scherm.appendChild(dobEl); scherm.appendChild(knoppen); scherm.appendChild(klad);
  vlak.appendChild(scherm);
  var gooiKnop = document.createElement("button");
  gooiKnop.type = "button"; gooiKnop.className = "knopje klein"; gooiKnop.textContent = "Gooien";
  knoppen.appendChild(gooiKnop);

  function nieuw() {
    dobbel = [1, 1, 1]; gehouden = [false, false, false]; doelIdx = 0; worpen = 0; klaar = false; begin = Date.now();
    Speelhal.bezig(0);
    teken();
  }
  function gooi() {
    if (klaar || doelIdx >= 3) return;
    if (worpen >= MAX_WORPEN) { einde(false); return; }
    var i;
    for (i = 0; i < dobbel.length; i++) if (!gehouden[i]) dobbel[i] = 1 + Math.floor(Math.random() * 6);
    worpen++;
    var u = hou(dobbel, gehouden, doelIdx);
    gehouden = u.gehouden; doelIdx = u.doelIdx;
    teken();
    if (doelIdx >= 3) einde(true);
  }
  function einde(gewonnen) {
    klaar = true; teken();
    Speelhal.klaar({ score: worpen, zetten: worpen, gewonnen: gewonnen, tijdMs: Date.now() - begin,
      detail: gewonnen ? "Kassie-zes in " + worpen + " worpen." : "Niet gehaald in " + MAX_WORPEN + " worpen." });
  }
  function teken() {
    dobEl.innerHTML = "";
    var i;
    for (i = 0; i < dobbel.length; i++) {
      var b = document.createElement("span");
      b.style.cssText = "display:inline-grid;place-items:center;width:74px;height:74px;font:700 2rem system-ui;border-radius:10px;background:" +
        (gehouden[i] ? "#d7f5e0" : "#fff") + ";border:2px solid #1b1f2a;";
      b.textContent = dobbel[i];
      dobEl.appendChild(b);
    }
    gooiKnop.disabled = klaar || doelIdx >= 3;
    klad.textContent = "Worpen: " + worpen + ". " +
      (doelIdx < 3 ? "Nog nodig: " + DOELEN[doelIdx] + " (doel " + (doelIdx + 1) + " van 3)." : "Klaar!") +
      " Volgorde: 4, dan 1, dan 6.";
  }

  gooiKnop.addEventListener("click", gooi);
  window.spelOpnieuw = nieuw;
  window.spelReken = { hou: hou, DOELEN: DOELEN, MAX_WORPEN: MAX_WORPEN };
  nieuw();
})();
