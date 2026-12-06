// De schil om elk spel: score, klok, melding en het opnieuw-knopje. Elk spel
// roept Speelhal.bezig() en Speelhal.klaar() aan; meer is niet nodig.
(function () {
  "use strict";
  var begin = Date.now();
  // In de speelhal zit dit spel in een kader; dan is de terugknop van de schil
  // dubbel met die van de speelhal zelf.
  if (window.parent !== window) document.body.classList.add("ingebed");
  var scoreVak = document.getElementById("hud-score");
  var tijdVak = document.getElementById("hud-tijd");
  var melding = document.getElementById("hud-melding");
  var klaar = false;

  function klok(ms) {
    var s = Math.floor(ms / 1000);
    return Math.floor(s / 60) + ":" + (s % 60 < 10 ? "0" : "") + (s % 60);
  }
  setInterval(function () {
    if (!klaar && tijdVak) tijdVak.textContent = klok(Date.now() - begin);
  }, 500);

  // De speelhal zet dit: de ouder kan de score ook laten zien en de tijd is dan
  // de tijd van het potje, niet van het scherm.
  window.SpeelhalTijd = function (ms) {
    var s = Math.round(ms / 100) / 10;
    return s >= 60 ? klok(ms) : s + " s";
  };

  var oudeBezig = window.Speelhal.bezig;
  window.Speelhal.bezig = function (score) {
    if (scoreVak) scoreVak.textContent = Number(score).toLocaleString("nl-NL");
    oudeBezig(score);
  };

  var oudeKlaar = window.Speelhal.klaar;
  window.Speelhal.klaar = function (uitslag) {
    klaar = true;
    if (!uitslag.tijdMs) uitslag.tijdMs = Date.now() - begin;
    if (scoreVak) scoreVak.textContent = Number(uitslag.score || 0).toLocaleString("nl-NL");
    if (melding) {
      melding.textContent = uitslag.gewonnen === false ? "Afgelopen. Druk op Opnieuw." : "Gehaald. Druk op Opnieuw.";
    }
    oudeKlaar(uitslag);
  };

  document.getElementById("hud-opnieuw").addEventListener("click", function () {
    if (typeof window.spelOpnieuw === "function") {
      begin = Date.now();
      klaar = false;
      if (melding) melding.textContent = "";
      if (scoreVak) scoreVak.textContent = "0";
      window.spelOpnieuw();
    } else {
      location.reload();
    }
  });

  // Volledig scherm knop: het spel vult dan het hele scherm. Toestellen die dit
  // niet kunnen (een iPhone bijvoorbeeld) krijgen de knop niet te zien.
  var volledigVak = document.getElementById("hud-volledig");
  function inVolledigScherm() {
    return !!(document.fullscreenElement || document.webkitFullscreenElement);
  }

  // Schaal het canvas via CSS transform zodat het het volledige scherm vult.
  function schaalCanvas() {
    var canvas = document.querySelector("#vlak canvas");
    if (!canvas) return;
    if (!inVolledigScherm()) {
      canvas.style.transform = "";
      canvas.style.marginTop = "";
      return;
    }
    var kopHoogte = document.querySelector(".kopspel") ? document.querySelector(".kopspel").offsetHeight : 0;
    var beschikbaarW = window.innerWidth;
    var beschikbaarH = window.innerHeight - kopHoogte;
    var schaal = Math.min(beschikbaarW / canvas.width, beschikbaarH / canvas.height);
    canvas.style.transformOrigin = "top left";
    canvas.style.transform = "scale(" + schaal + ")";
    canvas.style.marginTop = Math.round((beschikbaarH - canvas.height * schaal) / 2) + "px";
    canvas.style.marginLeft = Math.round((beschikbaarW - canvas.width * schaal) / 2) + "px";
  }

  function volledigStand() {
    if (!volledigVak) return;
    var aan = inVolledigScherm();
    volledigVak.textContent = aan ? "Klein scherm" : "Volledig scherm";
    document.body.classList.toggle("volledig", aan);
    setTimeout(schaalCanvas, 60); // even wachten tot de browser het scherm heeft aangepast
  }
  if (volledigVak) {
    if (!document.documentElement.requestFullscreen) {
      volledigVak.classList.add("verborgen");
    } else {
      volledigVak.addEventListener("click", function () {
        if (inVolledigScherm()) {
          (document.exitFullscreen || document.webkitExitFullscreen).call(document);
        } else {
          var belofte = document.documentElement.requestFullscreen();
          if (belofte && belofte.catch) belofte.catch(function () { /* de browser weigerde */ });
        }
      });
    }
    document.addEventListener("fullscreenchange", function () { volledigStand(); window.dispatchEvent(new Event("resize")); });
    document.addEventListener("webkitfullscreenchange", function () { volledigStand(); window.dispatchEvent(new Event("resize")); });
    window.addEventListener("resize", schaalCanvas);
  }

  window.addEventListener("keydown", function (e) {
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].indexOf(e.key) >= 0) e.preventDefault();
  });
})();
