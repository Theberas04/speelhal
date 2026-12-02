// Woordladder: verander steeds een letter en kom bij het doelwoord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var START = "kaas", DOEL = "koek";
  var huidig, ladder, sel, zetten, klaar, begin;
  var kop = document.createElement("p");
  kop.style.cssText = "text-align:center;font-size:1rem;margin:6px 0;";
  var woordVak = document.createElement("div");
  woordVak.style.cssText = "display:flex;justify-content:center;gap:8px;margin:6px 0;";
  var ladderVak = document.createElement("p");
  ladderVak.className = "klad";
  ladderVak.style.fontSize = "1rem";
  var letterVak = document.createElement("div");
  letterVak.className = "grid";
  letterVak.style.gridTemplateColumns = "repeat(7, minmax(0, 1fr))";
  letterVak.style.gap = "6px";
  letterVak.style.maxWidth = "360px";
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(kop);
  vlak.appendChild(woordVak);
  vlak.appendChild(ladderVak);
  vlak.appendChild(letterVak);
  vlak.appendChild(klad);

  function nieuw() {
    huidig = START; ladder = [START]; sel = 0; zetten = 0; klaar = false; begin = Date.now();
    kop.textContent = "Van " + START.toUpperCase() + " naar " + DOEL.toUpperCase() + ".";
    klad.textContent = "Tik een plek in het woord, dan een nieuwe letter.";
    Speelhal.bezig(0);
    teken();
  }

  function kies(i) {
    if (klaar) return;
    sel = i;
    teken();
  }

  function zetLetter(l) {
    if (klaar || sel < 0) return;
    var arr = huidig.split("");
    arr[sel] = l;
    var nieuwWoord = arr.join("");
    if (nieuwWoord === huidig) return;
    huidig = nieuwWoord;
    zetten++;
    ladder.push(huidig);
    ladderVak.textContent = ladder.map(function (w) { return w.toUpperCase(); }).join(" \u2192 ");
    Speelhal.bezig(zetten);
    teken();
    if (huidig === DOEL) eindig();
  }

  function eindig() {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({ score: Math.max(0, 100 - zetten * 5), tijdMs: Date.now() - begin, zetten: zetten,
      gewonnen: true, detail: "de ladder in " + zetten + " stappen" });
  }

  function teken() {
    woordVak.innerHTML = "";
    for (var i = 0; i < huidig.length; i++) {
      (function (idx) {
        var b = document.createElement("button");
        b.type = "button";
        b.style.cssText = "width:48px;height:56px;border-radius:8px;font-size:1.6rem;font-weight:700;" +
          "text-transform:uppercase;border:1px solid " + (sel === idx ? "#2563eb" : "#d7dbeb") + ";" +
          "background:" + (sel === idx ? "#dbeafe" : "#fff") + ";";
        b.textContent = huidig[idx];
        b.addEventListener("click", function () { kies(idx); });
        woordVak.appendChild(b);
      })(i);
    }
    letterVak.innerHTML = "";
    "abcdefghijklmnopqrstuvwxyz".split("").forEach(function (l) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "aspect-ratio:auto;padding:.5rem 0;font-weight:700;text-transform:uppercase;";
      b.textContent = l;
      b.addEventListener("click", function () { zetLetter(l); });
      letterVak.appendChild(b);
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
