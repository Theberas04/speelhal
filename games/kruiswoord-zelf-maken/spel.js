// kruiswoord-zelf-maken: bedenk het woord bij elke omschrijving en vul het kruiswoord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [{"woord": "MOLEN", "lengte": 5, "clue": "maalt graan op de wind"}, {"woord": "KAAS", "lengte": 4, "clue": "gele zuivel uit een wiel"}, {"woord": "BOOT", "lengte": 4, "clue": "vaart over het water"}, {"woord": "FIETS", "lengte": 5, "clue": "heeft twee wielen en trappers"}, {"woord": "WIND", "lengte": 4, "clue": "waait en laat de wieken draaien"}, {"woord": "BLOEM", "lengte": 5, "clue": "bloeit in de tuin"}];
  var gedaan, zetten, klaar;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;max-width:640px;width:100%";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    gedaan = new Array(WOORDEN.length).fill(false);
    zetten = 0; klaar = false;
    klad.textContent = "Typ het woord bij elke omschrijving en druk op Enter.";
    Speelhal.bezig(0);
    teken();
  }

  function probeer(i, tekst) {
    if (klaar || gedaan[i]) return;
    zetten++;
    Speelhal.bezig(zetten);
    if ((tekst || "").toUpperCase().replace(/[^A-Z]/g, "") === WOORDEN[i].woord) {
      gedaan[i] = true;
      klad.textContent = "Goed!";
      if (gedaan.every(Boolean)) return einde();
    } else {
      klad.textContent = "Niet goed, probeer nog eens (" + WOORDEN[i].lengte + " letters).";
    }
    teken();
  }

  function einde() {
    klaar = true;
    klad.textContent = "Klaar in " + zetten + " zetten!";
    Speelhal.klaar({ score: zetten, zetten: zetten, gewonnen: true, detail: zetten + " zetten" });
  }

  function teken() {
    scherm.innerHTML = "";
    WOORDEN.forEach(function (w, i) {
      var regel = document.createElement("div");
      regel.style.cssText = "display:flex;gap:8px;align-items:center";
      var clue = document.createElement("span");
      clue.style.cssText = "flex:1;font-size:.9rem;" + (gedaan[i] ? "color:#0f9d58" : "");
      clue.textContent = w.clue + " (" + w.lengte + " letters)";
      var invoer = document.createElement("input");
      invoer.type = "text";
      invoer.placeholder = gedaan[i] ? w.woord : "?";
      invoer.disabled = gedaan[i];
      invoer.style.cssText = "width:130px;font:inherit;padding:.3rem .5rem;border:1px solid #d5d9e4;border-radius:8px";
      (function (index) {
        invoer.addEventListener("keydown", function (e) {
          if (e.key === "Enter") { probeer(index, invoer.value); }
        });
      })(i);
      regel.appendChild(clue); regel.appendChild(invoer);
      scherm.appendChild(regel);
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
