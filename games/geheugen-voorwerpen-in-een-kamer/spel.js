// Geheugen: voorwerpen in een kamer: wat lag waar in de kamer?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var POOL = ["🐶","🐱","🐭","🐹","🐰","🦊","🐻","🐼","🐨","🐯","🦁","🐮"];
  var B = 4, H = 4, K = 5, RONDEN = 4;
  var rooster = document.createElement("div");
  rooster.style.cssText = "display:grid;grid-template-columns:repeat(" + B + ",64px);gap:8px;justify-content:center;";
  vlak.appendChild(rooster);
  var regel = document.createElement("p"); regel.className = "klad"; vlak.appendChild(regel);
  var kiesVak = document.createElement("div");
  kiesVak.style.cssText = "display:flex;gap:10px;justify-content:center;margin-top:10px;flex-wrap:wrap;";
  vlak.appendChild(kiesVak);
  var plaats, ronde, score, klaarV;
  function schud(l) { for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = l[i]; l[i] = l[j]; l[j] = t; } return l; }
  function nieuw() { ronde = 0; score = 0; klaarV = false; Speelhal.bezig(0); volgendeRonde(); }
  function tekenKamer(verberg) {
    rooster.innerHTML = "";
    for (var i = 0; i < B * H; i++) {
      var d = document.createElement("div");
      d.style.cssText = "width:64px;height:64px;display:flex;align-items:center;justify-content:center;font-size:1.8rem;background:#eef1f9;border-radius:12px;";
      if (!verberg && plaats[i]) d.innerHTML = plaats[i];
      rooster.appendChild(d);
    }
  }
  function volgendeRonde() {
    ronde++;
    if (ronde > RONDEN) { klaarV = true; return einde(); }
    var pool = schud(POOL.slice());
    plaats = new Array(B * H).fill("");
    var plekken = schud([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]).slice(0, K);
    plekken.forEach(function (p, i) { plaats[p] = pool[i]; });
    kiesVak.innerHTML = ""; regel.textContent = "Kijk goed: wat lag waar?";
    tekenKamer(false);
    var vraagPlek = plekken[Math.floor(Math.random() * plekken.length)];
    var goed = plaats[vraagPlek];
    setTimeout(function () {
      if (klaarV) return;
      tekenKamer(true);
      var r = Math.floor(vraagPlek / B) + 1, k = (vraagPlek % B) + 1;
      regel.textContent = "Wat lag op rij " + r + ", kolom " + k + "?";
      var opties = schud(pool.slice(0, 4));
      if (opties.indexOf(goed) < 0) opties[0] = goed;
      schud(opties).forEach(function (t) {
        var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
        b.style.cssText = "width:64px;height:64px;font-size:1.8rem;border-radius:12px;";
        b.innerHTML = t;
        b.addEventListener("click", function () { klik(t === goed); });
        kiesVak.appendChild(b);
      });
    }, 2200);
  }
  function klik(g) { if (klaarV) return; if (g) { score += 1; Speelhal.bezig(score); } kiesVak.innerHTML = ""; volgendeRonde(); }
  function einde() { regel.textContent = "Klaar: " + score + " van " + RONDEN + " goed."; Speelhal.klaar({ score: score, gewonnen: score >= 2, detail: score + " van " + RONDEN + " goed" }); }
  window.spelOpnieuw = nieuw; nieuw();
})();
