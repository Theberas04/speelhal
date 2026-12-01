// filippine-met-thema: alle woorden uit een dierenthema; het sleutelwoord rolt eruit.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RIJEN = [{"woord": "DUIF", "lengte": 4, "clue": "vliegt als postbode rond"}, {"woord": "TIJGER", "lengte": 6, "clue": "gestreepte kat uit de jungle"}, {"woord": "AREND", "lengte": 5, "clue": "grote roofvogel"}, {"woord": "ZEBRA", "lengte": 5, "clue": "gestreept paard uit Afrika"}, {"woord": "KAMEEL", "lengte": 6, "clue": "draagt bulten in de woestijn"}, {"woord": "KONIJN", "lengte": 6, "clue": "langoor in een hok"}];
  var SLEUTEL = "DIEREN";
  var ingevuld, beginTijd, klaar;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;max-width:640px;width:100%";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    ingevuld = new Array(RIJEN.length).fill(false);
    klaar = false; beginTijd = Date.now();
    klad.textContent = "Los alle dieren op. De letter op de rij-positie vormt het sleutelwoord.";
    Speelhal.bezig(0);
    teken();
  }

  function probeer(i, tekst) {
    if (klaar || ingevuld[i]) return;
    if ((tekst || "").toUpperCase().replace(/[^A-Z]/g, "") === RIJEN[i].woord) {
      ingevuld[i] = true;
      Speelhal.bezig(ingevuld.filter(Boolean).length * 10);
      if (ingevuld.every(Boolean)) return einde();
    } else {
      klad.textContent = "Dat is het niet. Denk aan: " + RIJEN[i].lengte + " letters.";
    }
    teken();
  }

  function einde() {
    klaar = true;
    var ms = Date.now() - beginTijd;
    klad.textContent = "Gevonden! Het sleutelwoord is " + SLEUTEL + ".";
    Speelhal.klaar({ score: Math.max(10, 600 - Math.round(ms / 1000)), tijdMs: ms, gewonnen: true, detail: "sleutelwoord " + SLEUTEL });
  }

  function teken() {
    scherm.innerHTML = "";
    var kop = document.createElement("p");
    kop.style.cssText = "font-weight:600;margin:0";
    kop.textContent = "Sleutelwoord: " + SLEUTEL.split("").map(function (l, i) { return ingevuld[i] ? l : "_"; }).join(" ");
    scherm.appendChild(kop);
    RIJEN.forEach(function (rij, i) {
      var regel = document.createElement("div");
      regel.style.cssText = "display:flex;gap:8px;align-items:center";
      var num = document.createElement("b");
      num.style.cssText = "width:20px;text-align:right";
      num.textContent = (i + 1);
      var clue = document.createElement("span");
      clue.style.cssText = "flex:1;font-size:.9rem";
      clue.textContent = rij.clue + " (" + rij.lengte + " letters)";
      var invoer = document.createElement("input");
      invoer.type = "text";
      invoer.placeholder = ingevuld[i] ? rij.woord : "?";
      invoer.disabled = ingevuld[i];
      invoer.style.cssText = "width:120px;font:inherit;padding:.3rem .5rem;border:1px solid #d5d9e4;border-radius:8px";
      (function (index) {
        invoer.addEventListener("keydown", function (e) {
          if (e.key === "Enter") { probeer(index, invoer.value); }
        });
      })(i);
      regel.appendChild(num); regel.appendChild(clue); regel.appendChild(invoer);
      scherm.appendChild(regel);
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
