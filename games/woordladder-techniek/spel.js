// Woordladder: techniek: verander steeds een letter.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");

  var PAD = ["muis", "buis", "buik", "duik", "duim", "duit", "ruit"], WOORDEN = ["muis", "moer", "bout", "tang", "zaag", "boor", "accu", "lamp", "chip", "pomp"];
  var stap = 0, zetten = 0, klaar = false;
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  uitleg.textContent = "Verander telkens één letter en kom van het ene woord bij het andere.";
  var route = document.createElement("p");
  route.style.cssText = "font-size:1.3rem;font-weight:700;margin:10px 0;";
  var opties = document.createElement("div");
  opties.className = "row";
  var melding = document.createElement("p");
  melding.className = "klein";
  vlak.appendChild(uitleg); vlak.appendChild(route); vlak.appendChild(opties); vlak.appendChild(melding);

  function nieuw() { stap = 0; zetten = 0; klaar = false; melding.textContent = ""; Speelhal.bezig(0); laad(); }
  function laad() {
    route.textContent = PAD[0].toUpperCase() + "  →  " + PAD[PAD.length - 1].toUpperCase() + "   (stap " + stap + " van " + (PAD.length - 1) + ")";
    opties.innerHTML = "";
    var juist = PAD[stap + 1];
    var kandidaten = [juist];
    while (kandidaten.length < 3) {
      var w = WOORDEN[Math.floor(Math.random() * WOORDEN.length)];
      if (w.length === juist.length && kandidaten.indexOf(w) < 0) kandidaten.push(w);
    }
    for (var i = kandidaten.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = kandidaten[i]; kandidaten[i] = kandidaten[j]; kandidaten[j] = t; }
    kandidaten.forEach(function (w) {
      var b = document.createElement("button");
      b.className = "knopje"; b.textContent = w.toUpperCase();
      b.addEventListener("click", function () { kies(w); });
      opties.appendChild(b);
    });
  }
  function kies(w) {
    if (klaar) return;
    zetten++;
    if (w === PAD[stap + 1]) {
      stap++; Speelhal.bezig(stap);
      if (stap >= PAD.length - 1) {
        klaar = true; melding.style.color = "#0f9d58"; melding.textContent = "Klaar!";
        Speelhal.klaar({ score: zetten, zetten: zetten, gewonnen: true, detail: "ladder af in " + zetten + " zetten" });
      } else laad();
    } else { melding.style.color = "#c0272d"; melding.textContent = "Dat is geen woord dat één letter verschilt."; }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
