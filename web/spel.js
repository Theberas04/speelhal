// Het contract tussen de speelhal en een spel. Elk spel laadt dit bestand en
// gebruikt alleen deze functies; de speelhal zorgt voor het account, het
// bijhouden van de scores en de ranglijst.
(function () {
  "use strict";

  var ouder = window.parent !== window ? window.parent : null;
  var klaarGemeld = false;
  var laatsteScore = null;

  function post(bericht) {
    if (ouder) ouder.postMessage(bericht, "*");
    else if (window.SpeelhalProef) window.SpeelhalProef(bericht);
  }

  window.Speelhal = {
    // Een tussenstand (mag vaak): de speelhal onthoudt hem alleen voor het scherm.
    bezig: function (score) {
      laatsteScore = score;
      post({ speelhal: "bezig", score: score });
    },

    // Het potje is afgelopen. Score is verplicht; de rest mag.
    klaar: function (uitslag) {
      uitslag = uitslag || {};
      klaarGemeld = true;
      post({
        speelhal: "klaar",
        score: typeof uitslag.score === "number" ? uitslag.score : (laatsteScore || 0),
        tijdMs: uitslag.tijdMs || null,
        zetten: uitslag.zetten || null,
        gewonnen: !!uitslag.gewonnen,
        detail: uitslag.detail || ""
      });
    },

    // Voor het scherm van de speelhal: welk spel en hoe het heet.
    meld: function (gegevens) { post({ speelhal: "meld", spel: gegevens }); },

    isKlaar: function () { return klaarGemeld; },

    // Hulpjes die elk spel mag gebruiken (geen verplichting).
    hulp: {
      // Teken een knop met tekst in een canvas-vriendelijke maat.
      knop: function (element, tekst, bijKlik) {
        element.textContent = tekst;
        element.addEventListener("click", bijKlik);
        return element;
      },
      // Seconden netjes als m:ss
      klok: function (seconden) {
        seconden = Math.max(0, Math.floor(seconden));
        var m = Math.floor(seconden / 60);
        var s = seconden % 60;
        return m + ":" + (s < 10 ? "0" : "") + s;
      },
      // Een bord van b bij h vakken als CSS-grid, met een klasse per vak.
      bord: function (doel, b, h, klasse) {
        doel.innerHTML = "";
        doel.style.display = "grid";
        doel.style.gridTemplateColumns = "repeat(" + b + ", 1fr)";
        doel.style.gridTemplateRows = "repeat(" + h + ", 1fr)";
        var vakken = [];
        for (var i = 0; i < b * h; i++) {
          var vak = document.createElement("div");
          vak.className = klasse || "vak";
          doel.appendChild(vak);
          vakken.push(vak);
        }
        return vakken;
      }
    }
  };
})();
