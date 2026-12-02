// Geheugen: wat is erbij gekomen?: wat is erbij gekomen?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var POOL = ["🐶","🐱","🐭","🐹","🐰","🦊","🐻","🐼","🐨","🐯","🦁","🐮"];
  var BASIS = 5, RONDEN = 5;
  var toonVak = document.createElement("div");
  toonVak.style.cssText = "display:flex;gap:10px;justify-content:center;min-height:80px;align-items:center;flex-wrap:wrap;";
  vlak.appendChild(toonVak);
  var regel = document.createElement("p"); regel.className = "klad"; vlak.appendChild(regel);
  var kiesVak = document.createElement("div");
  kiesVak.style.cssText = "display:flex;gap:10px;justify-content:center;margin-top:10px;flex-wrap:wrap;";
  vlak.appendChild(kiesVak);
  var oud, nieuw, ronde, score, klaarV;
  function schud(l) { for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = l[i]; l[i] = l[j]; l[j] = t; } return l; }
  function blok(t) { var d = document.createElement("div"); d.style.cssText = "width:64px;height:64px;display:flex;align-items:center;justify-content:center;font-size:1.8rem;background:#eef1f9;border-radius:12px;"; d.innerHTML = t; return d; }
  function nieuw() { ronde = 0; score = 0; klaarV = false; Speelhal.bezig(0); volgendeRonde(); }
  function volgendeRonde() {
    ronde++;
    if (ronde > RONDEN) { klaarV = true; return einde(); }
    var pool = schud(POOL.slice());
    oud = pool.slice(0, BASIS);
    nieuw = pool[BASIS];
    toonVak.innerHTML = ""; kiesVak.innerHTML = "";
    oud.forEach(function (t) { toonVak.appendChild(blok(t)); });
    regel.textContent = "Ronde " + ronde + ": kijk goed...";
    setTimeout(function () {
      if (klaarV) return;
      toonVak.innerHTML = "";
      var nu = schud(oud.concat([nieuw]));
      regel.textContent = "Welk item is erbij gekomen?";
      nu.forEach(function (t) {
        var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
        b.style.cssText = "width:64px;height:64px;font-size:1.8rem;border-radius:12px;";
        b.innerHTML = t;
        b.addEventListener("click", function () { klik(t === nieuw); });
        kiesVak.appendChild(b);
      });
    }, 1600);
  }
  function klik(goed) { if (klaarV) return; if (goed) { score += 1; Speelhal.bezig(score); } kiesVak.innerHTML = ""; volgendeRonde(); }
  function einde() { regel.textContent = "Klaar: " + score + " van " + RONDEN + " goed."; Speelhal.klaar({ score: score, gewonnen: score >= 3, detail: score + " van " + RONDEN + " goed" }); }
  window.spelOpnieuw = nieuw; nieuw();
})();
