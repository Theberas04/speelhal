// Cijferreeksen onthouden: de reeks wordt elke ronde een cijfer langer.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var reeks = "", lengte = 3, beste = 0, klaar = false, fase = "toon";
  var kop = document.createElement("p"); kop.className = "vraag"; kop.style.fontSize = "1.5rem"; kop.style.letterSpacing = "8px";
  var rij = document.createElement("div");
  rij.style.cssText = "display:flex;gap:10px;justify-content:center;flex-wrap:wrap;align-items:center;";
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.inputMode = "numeric"; invoer.autocomplete = "off";
  invoer.style.cssText = "font-size:1.3rem;padding:12px 14px;width:170px;letter-spacing:6px;border:1px solid #cbd2e0;border-radius:10px;text-align:center;";
  var knop = document.createElement("button"); knop.type = "button"; knop.className = "knopje"; knop.textContent = "Klaar";
  rij.appendChild(invoer); rij.appendChild(knop);
  vlak.appendChild(kop); vlak.appendChild(rij);

  function nieuw() { lengte = 3; beste = 0; klaar = false; Speelhal.bezig(0); ronde(); }
  function ronde() {
    reeks = "";
    for (var i = 0; i < lengte; i++) reeks += Math.floor(Math.random() * 10);
    fase = "toon"; invoer.value = ""; kop.textContent = reeks;
    setTimeout(function () {
      if (klaar) return;
      fase = "typ"; kop.textContent = "Typ de cijfers na."; invoer.focus();
    }, 500 + lengte * 350);
  }
  function check() {
    if (klaar || fase !== "typ") return;
    if (invoer.value === reeks) { beste = lengte; lengte++; Speelhal.bezig(beste); ronde(); }
    else einde();
  }
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") check(); });
  knop.addEventListener("click", check);
  function einde() { klaar = true; Speelhal.klaar({ score: beste, zetten: beste, gewonnen: beste >= 5,
    detail: "langste reeks: " + beste + " cijfers" }); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
