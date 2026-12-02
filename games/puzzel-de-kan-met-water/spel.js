// Puzzel: de kan met water -- meet precies vier liter af
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEIN = 3, GROOT = 5;
  var a, b, klaar, begonnen, startTijd, stappen;
  var vak = document.createElement("p");
  vak.style.cssText = "font-size:1.1rem;font-weight:700;margin:8px 0;";
  var knoppen = document.createElement("div");
  knoppen.className = "grid";
  knoppen.style.gridTemplateColumns = "repeat(2, minmax(150px, 1fr))";
  knoppen.style.gap = "10px";
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(vak);
  vlak.appendChild(knoppen);
  vlak.appendChild(klad);
  klad.textContent = "Met een kan van 3 liter en een kan van 5 liter wil je precies 4 liter in de grote kan krijgen.";

  var ACTIES = [
    ["Vul de kleine kan", function () { a = KLEIN; }],
    ["Vul de grote kan", function () { b = GROOT; }],
    ["Leeg de kleine kan", function () { a = 0; }],
    ["Leeg de grote kan", function () { b = 0; }],
    ["Giet klein in groot", function () { var r = Math.min(a, GROOT - b); a -= r; b += r; }],
    ["Giet groot in klein", function () { var r = Math.min(b, KLEIN - a); b -= r; a += r; }],
  ];
  function nieuw() {
    a = 0; b = 0; klaar = false; begonnen = false; startTijd = 0; stappen = 0;
    Speelhal.bezig(0);
    knoppen.innerHTML = "";
    ACTIES.forEach(function (actie) {
      var kn = document.createElement("button");
      kn.type = "button";
      kn.className = "knopje";
      kn.style.padding = "14px 8px";
      kn.textContent = actie[0];
      kn.addEventListener("click", function () { doe(actie[1]); });
      knoppen.appendChild(kn);
    });
    toon();
  }
  function toon() {
    vak.textContent = "Kleine kan: " + a + " liter     Grote kan: " + b + " liter";
  }
  function doe(fn) {
    if (klaar) return;
    if (!begonnen) { begonnen = true; startTijd = Date.now(); }
    fn();
    stappen++;
    Speelhal.bezig(stappen);
    toon();
    if (b === 4) einde();
  }
  function einde() {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({ score: 0, tijdMs: Date.now() - startTijd, zetten: stappen, gewonnen: true,
      detail: "vier liter in " + stappen + " stappen" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
