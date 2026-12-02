// Woorden aanvullen: feestdagen: vul de ontbrekende letters aan.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");

  var WOORDEN = ["kerstboom", "vuurwerk", "pepernoten", "paashaas", "sinterklaas", "oliebol", "verjaardag", "vuurpijl", "champagne", "marsepein", "kerstbal", "cadeau"];
  var idx = 0, beginTijd = 0, huidig = null;
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  uitleg.textContent = "Vul de ontbrekende letters in en klik op Klaar.";
  var doos = document.createElement("div");
  var melding = document.createElement("p");
  melding.className = "klein";
  var rij0 = document.createElement("div");
  rij0.className = "row";
  var knop = document.createElement("button");
  knop.className = "knopje";
  knop.textContent = "Klaar";
  knop.addEventListener("click", controleer);
  rij0.appendChild(knop);
  vlak.appendChild(uitleg); vlak.appendChild(doos); vlak.appendChild(rij0); vlak.appendChild(melding);

  function nieuw() { idx = 0; beginTijd = Date.now(); melding.textContent = ""; laad(); Speelhal.bezig(0); }
  function laad() {
    var w = WOORDEN[idx], pos = [], p, n = Math.max(1, Math.floor(w.length / 3)), g = 0;
    while (pos.length < n && g++ < 60) { p = Math.floor(Math.random() * w.length); if (pos.indexOf(p) < 0) pos.push(p); }
    doos.innerHTML = "";
    var rij = document.createElement("div");
    rij.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin:18px 0;font-size:1.6rem;";
    for (var i = 0; i < w.length; i++) {
      if (pos.indexOf(i) >= 0) {
        var inp = document.createElement("input");
        inp.maxLength = 1; inp.dataset.i = i; inp.setAttribute("aria-label", "letter");
        inp.style.cssText = "width:32px;height:44px;text-align:center;font-size:1.4rem;border:2px solid #cbd5e1;border-radius:8px;";
        rij.appendChild(inp);
      } else {
        var s = document.createElement("span");
        s.textContent = w[i];
        s.style.cssText = "width:22px;text-align:center;";
        rij.appendChild(s);
      }
    }
    doos.appendChild(rij); huidig = w;
  }
  function controleer() {
    if (!huidig) return;
    var inputs = doos.querySelectorAll("input"), goed = true;
    for (var i = 0; i < inputs.length; i++) if (inputs[i].value.toLowerCase() !== huidig[+inputs[i].dataset.i]) goed = false;
    if (!goed) { melding.style.color = "#c0272d"; melding.textContent = "Nog niet goed, probeer nog eens."; return; }
    melding.style.color = "#0f9d58"; melding.textContent = "Goed!";
    idx++; Speelhal.bezig(idx);
    if (idx >= WOORDEN.length) {
      var ms = Date.now() - beginTijd;
      Speelhal.klaar({ score: Math.round(ms / 1000), tijdMs: ms, zetten: WOORDEN.length, gewonnen: true, detail: WOORDEN.length + " woorden aangevuld" });
    } else laad();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
