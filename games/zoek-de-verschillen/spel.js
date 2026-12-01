// Zoek de verschillen: twee plaatjes, vind alle verschillen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUREN = ["#e57373", "#4fc3f7", "#81c784", "#ffd54f", "#ba68c8", "#ff8a65", "#90a4ae", "#f06292"];
  var N = 6, K = 5;
  var links, rechts, gevonden, aantal, beginTijd, afgelopen;

  var kader = document.createElement("div");
  kader.style.cssText = "display:flex;gap:28px;justify-content:center;align-items:flex-start;";
  vlak.appendChild(kader);

  var linksVak = document.createElement("div");
  var rechtsVak = document.createElement("div");
  [linksVak, rechtsVak].forEach(function (v) {
    v.className = "grid";
    v.style.cssText = "display:grid;grid-template-columns:repeat(" + N + ", 46px);gap:4px;";
  });
  kader.appendChild(linksVak);
  kader.appendChild(rechtsVak);

  var regel = document.createElement("p");
  regel.className = "klad";
  vlak.appendChild(regel);

  function nieuw() {
    links = []; rechts = []; gevonden = [];
    for (var i = 0; i < N * N; i++) { links.push(KLEUREN[Math.floor(Math.random() * KLEUREN.length)]); gevonden.push(false); }
    rechts = links.slice();
    var gedaan = 0, beveiliger = 0;
    while (gedaan < K && beveiliger < 500) {
      beveiliger += 1;
      var p = Math.floor(Math.random() * N * N);
      if (rechts[p] === links[p]) {
        var nieuwKleur = KLEUREN[Math.floor(Math.random() * KLEUREN.length)];
        if (nieuwKleur !== links[p]) { rechts[p] = nieuwKleur; gedaan += 1; }
      }
    }
    aantal = 0; afgelopen = false; beginTijd = Date.now();
    Speelhal.bezig(0);
    teken();
  }

  function vakKleur(kleur, i, klikbaar) {
    var c = document.createElement("div");
    c.style.cssText = "width:46px;height:46px;border-radius:8px;background:" + kleur + ";" +
      (gevonden[i] && klikbaar ? "outline:3px solid #1b1b1b;" : "");
    if (klikbaar) c.style.cursor = "pointer";
    return c;
  }

  function teken() {
    linksVak.innerHTML = "";
    rechtsVak.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      linksVak.appendChild(vakKleur(links[i], i, false));
      var r = vakKleur(rechts[i], i, true);
      (function (index, el) { el.addEventListener("click", function () { klik(index); }); })(i, r);
      rechtsVak.appendChild(r);
    }
    regel.textContent = "Vind de " + K + " verschillen in het rechterplaatje. Gevonden: " + aantal + ".";
  }

  function klik(i) {
    if (afgelopen || gevonden[i]) return;
    if (rechts[i] !== links[i]) {
      gevonden[i] = true;
      aantal += 1;
      Speelhal.bezig(aantal);
      if (aantal === K) {
        afgelopen = true;
        Speelhal.klaar({ score: aantal, tijdMs: Date.now() - beginTijd, gewonnen: true,
          detail: "alle " + K + " verschillen gevonden" });
      }
      teken();
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
