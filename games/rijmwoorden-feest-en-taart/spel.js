// Rijmwoorden: tik twee woorden uit feest en taart aan die op elkaar rijmen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var GROEPEN = [["taart", "baard"], ["slinger", "vinger"], ["ballon", "kanon"], ["kaars", "vaars"], ["feest", "beest"]];
  var woorden, groep, weg, keuze, score, klaar;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(3, 132px)";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik twee woorden aan die op elkaar rijmen.";
  vlak.appendChild(klad);

  function nieuw() {
    woorden = []; groep = [];
    GROEPEN.forEach(function (paren, g) {
      paren.forEach(function (w) { woorden.push(w); groep.push(g); });
    });
    for (var j = woorden.length - 1; j > 0; j--) {
      var r = Math.floor(Math.random() * (j + 1));
      var tw = woorden[j], tg = groep[j];
      woorden[j] = woorden[r]; groep[j] = groep[r];
      woorden[r] = tw; groep[r] = tg;
    }
    weg = woorden.map(function () { return false; });
    keuze = null; score = 0; klaar = false;
    Speelhal.bezig(0);
    teken();
  }
  function alles() {
    for (var i = 0; i < weg.length; i++) if (!weg[i]) return false;
    return true;
  }
  function klik(i) {
    if (klaar || weg[i]) return;
    if (keuze === null) { keuze = i; teken(); return; }
    if (keuze === i) { keuze = null; teken(); return; }
    if (groep[keuze] === groep[i]) {
      weg[keuze] = true; weg[i] = true; keuze = null;
      score += 10; Speelhal.bezig(score); teken();
      if (alles()) einde();
    } else {
      keuze = i; teken();
    }
  }
  function einde() {
    klaar = true;
    Speelhal.klaar({ score: score, gewonnen: true, detail: "alle rijmwoorden gevonden" });
  }
  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < woorden.length; i++) {
      var k = document.createElement("button");
      k.type = "button";
      k.className = "knopje klein";
      k.style.fontSize = "1.05rem";
      if (weg[i]) { k.style.visibility = "hidden"; k.disabled = true; }
      else {
        k.textContent = woorden[i];
        k.style.background = i === keuze ? "#2563eb" : "#fff";
        k.style.color = i === keuze ? "#fff" : "#1b1f2a";
      }
      k.addEventListener("click", function (ii) { return function () { klik(ii); }; }(i));
      rooster.appendChild(k);
    }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();