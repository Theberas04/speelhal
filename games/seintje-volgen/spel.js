// Seintje volgen: onthoud de volgorde van de lichten en herhaal hem.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(2, 118px)";
  rooster.style.gap = "12px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Kijk goed en klik de volgorde daarna precies na.";
  vlak.appendChild(klad);

  var CSS = ["#ef4444", "#22c55e", "#3b82f6", "#facc15"];
  var knoppen = [];
  var reeks, beurt, score, klaar, magKlikken, timer;

  function maak() {
    for (var i = 0; i < 4; i++) {
      var k = document.createElement("button");
      k.type = "button";
      k.className = "knopje";
      k.style.cssText = "width:118px;height:118px;border-radius:18px;opacity:.5;" +
        "background:" + CSS[i] + ";transition:opacity .1s,transform .1s;";
      (function (index) {
        k.addEventListener("click", function () { klik(index); });
      })(i);
      rooster.appendChild(k);
      knoppen.push(k);
    }
  }

  function nieuw() {
    clearTimeout(timer);
    reeks = []; beurt = 0; score = 0; klaar = false; magKlikken = false;
    knoppen.forEach(function (k) { k.style.opacity = "0.5"; });
    Speelhal.bezig(0);
    volgendeRonde();
  }

  function volgendeRonde() {
    reeks.push(Math.floor(Math.random() * 4));
    speelReeks();
  }

  function speelReeks() {
    magKlikken = false; beurt = 0;
    var i = 0;
    function verder() {
      if (klaar) return;
      if (i >= reeks.length) { magKlikken = true; return; }
      knipper(reeks[i]);
      i++;
      timer = setTimeout(verder, 560);
    }
    timer = setTimeout(verder, 550);
  }

  function knipper(i) {
    knoppen[i].style.opacity = "1";
    knoppen[i].style.transform = "scale(.9)";
    setTimeout(function () {
      knoppen[i].style.opacity = "0.5";
      knoppen[i].style.transform = "scale(1)";
    }, 320);
  }

  function klik(i) {
    if (klaar || !magKlikken) return;
    if (i === reeks[beurt]) {
      knipper(i);
      beurt++;
      if (beurt === reeks.length) {
        score += 10;
        Speelhal.bezig(score);
        volgendeRonde();
      }
    } else {
      einde();
    }
  }

  function einde() {
    klaar = true;
    clearTimeout(timer);
    Speelhal.klaar({ score: score, zetten: reeks.length, gewonnen: score >= 50, detail: "reeks van " + reeks.length });
  }

  maak();
  window.spelOpnieuw = nieuw;
  nieuw();
})();
