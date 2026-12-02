// Simon zegt: vruchten van de zomer
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var NAMEN = ["Kers", "Aardbei", "Druif", "Peer"];
  var KLEUREN = ["#c0392b", "#2980b9", "#1f8a4c", "#d35400"];
  var reeks, invoer, score, klaar, aanHetTonen;
  var knoppen = [];
  var rij = document.createElement("div");
  rij.className = "grid";
  rij.style.gridTemplateColumns = "repeat(2, 120px)";
  rij.style.gap = "10px";
  for (var i = 0; i < 4; i++) {
    (function (k) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      b.style.cssText = "width:120px;height:120px;border-radius:14px;font-size:1.05rem;font-weight:700;" +
        "color:#fff;background:" + KLEUREN[k] + ";";
      b.textContent = NAMEN[k];
      b.addEventListener("click", function () { klik(k); });
      knoppen.push(b);
      rij.appendChild(b);
    })(i);
  }
  vlak.appendChild(rij);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Kijk goed naar de reeks en tik hem daarna in dezelfde volgorde na.";
  vlak.appendChild(klad);

  function nieuw() {
    reeks = []; invoer = 0; score = 0; klaar = false; aanHetTonen = false;
    Speelhal.bezig(0);
    volgende();
  }

  function volgende() {
    reeks.push(Math.floor(Math.random() * 4));
    toonReeks();
  }

  function toonReeks() {
    aanHetTonen = true;
    var i = 0;
    function stap() {
      if (klaar) { aanHetTonen = false; return; }
      if (i >= reeks.length) { aanHetTonen = false; invoer = 0; return; }
      var k = reeks[i];
      knoppen[k].style.filter = "brightness(1.8)";
      setTimeout(function () {
        knoppen[k].style.filter = "";
        i++;
        setTimeout(stap, 200);
      }, 420);
    }
    setTimeout(stap, 450);
  }

  function knipper(k) {
    knoppen[k].style.filter = "brightness(1.8)";
    setTimeout(function () { knoppen[k].style.filter = ""; }, 180);
  }

  function klik(k) {
    if (klaar || aanHetTonen) return;
    knipper(k);
    if (k === reeks[invoer]) {
      invoer++;
      if (invoer === reeks.length) {
        score = reeks.length;
        Speelhal.bezig(score);
        aanHetTonen = true;
        setTimeout(function () { if (!klaar) volgende(); }, 650);
      }
    } else {
      einde();
    }
  }

  function einde() {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({
      score: score,
      zetten: score,
      gewonnen: score > 0,
      detail: score ? "reeks van " + score + " onthouden" : "meteen mis"
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
