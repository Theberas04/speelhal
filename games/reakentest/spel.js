// Reakentest: hoe snel ben je? Vijf pogingen, de snelste telt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var pogingen = [], stand, wachtOpGroen, startTijd, timer;
  var scherm = document.createElement("button");
  scherm.type = "button";
  scherm.style.cssText = "width:min(420px,80vw);height:240px;border-radius:18px;border:0;cursor:pointer;" +
    "font:600 1.15rem system-ui;background:#eef1f9;color:#1b1f2a";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    pogingen = []; stand = 0; klaarNiet();
    Speelhal.bezig(0);
    scherm.textContent = "Klik om te beginnen";
    scherm.style.background = "#eef1f9";
  }

  function klaarNiet() {
    wachtOpGroen = false;
    clearTimeout(timer);
  }

  function ronde() {
    if (stand >= 5) return;
    stand++;
    klad.textContent = "Poging " + stand + " van 5 -- wacht op groen...";
    scherm.style.background = "#fde8e8";
    scherm.textContent = "Wachten...";
    wachtOpGroen = false;
    timer = setTimeout(function () {
      wachtOpGroen = true;
      startTijd = Date.now();
      scherm.style.background = "#34c37a";
      scherm.textContent = "KLIK!";
    }, 700 + Math.random() * 2200);
  }

  scherm.addEventListener("click", function () {
    if (stand >= 5) return nieuw();
    if (!wachtOpGroen && stand === 0) {
      scherm.textContent = "Nog even wachten...";
      return ronde();
    }
    if (!wachtOpGroen) {
      // te vroeg geklikt
      klaarNiet();
      scherm.style.background = "#eef1f9";
      scherm.textContent = "Te vroeg! Klik voor de volgende poging";
      klad.textContent = "Te vroeg geklikt -- die poging telt niet.";
      stand--;
      return;
    }
    var tijd = Date.now() - startTijd;
    pogingen.push(tijd);
    wachtOpGroen = false;
    scherm.style.background = "#eef1f9";
    if (pogingen.length >= 5) {
      var beste = Math.min.apply(null, pogingen);
      var gemiddelde = Math.round(pogingen.reduce(function (a, b) { return a + b; }, 0) / pogingen.length);
      scherm.textContent = "Klaar: " + beste + " ms";
      klad.textContent = "Snelste " + beste + " ms, gemiddeld " + gemiddelde + " ms. Klik om opnieuw te doen.";
      stand = 5;
      Speelhal.klaar({ score: Math.max(1, 1000 - beste), tijdMs: beste, gewonnen: true, detail: "snelste " + beste + " ms, gemiddeld " + gemiddelde + " ms" });
      return;
    }
    scherm.textContent = tijd + " ms -- klik voor poging " + (pogingen.length + 1);
    klad.textContent = "Die was " + tijd + " ms.";
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
