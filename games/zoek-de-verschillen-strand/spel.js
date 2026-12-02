// Zoek de verschillen: strand: vind de tien verschillen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var POOL = ["🏖️","🌊","🐚","⛱️","🦀","🏄","🐟","🪣"];
  var N = 6, K = 10;
  var links, rechts, gevonden, aantal, beginTijd, afgelopen;
  var kader = document.createElement("div"); kader.style.cssText = "display:flex;gap:24px;justify-content:center;align-items:flex-start;flex-wrap:wrap;"; vlak.appendChild(kader);
  var linksVak = document.createElement("div"), rechtsVak = document.createElement("div");
  [linksVak, rechtsVak].forEach(function (v) { v.style.cssText = "display:grid;grid-template-columns:repeat(" + N + ",50px);gap:4px;"; });
  kader.appendChild(linksVak); kader.appendChild(rechtsVak);
  var regel = document.createElement("p"); regel.className = "klad"; vlak.appendChild(regel);
  function kies() { return POOL[Math.floor(Math.random() * POOL.length)]; }
  function nieuw() {
    links = []; rechts = []; gevonden = [];
    for (var i = 0; i < N * N; i++) { links.push(kies()); gevonden.push(false); }
    rechts = links.slice();
    var gedaan = 0, beveiliger = 0;
    while (gedaan < K && beveiliger < 3000) {
      beveiliger++;
      var p = Math.floor(Math.random() * N * N);
      if (rechts[p] !== links[p]) continue;
      var nk = kies(); if (nk !== links[p]) { rechts[p] = nk; gedaan++; }
    }
    aantal = 0; afgelopen = false; beginTijd = Date.now();
    Speelhal.bezig(0); teken();
  }
  function cel(txt, i, klik) {
    var d = document.createElement(klik ? "button" : "div");
    if (klik) d.type = "button";
    d.style.cssText = "width:50px;height:50px;display:flex;align-items:center;justify-content:center;font-size:1.4rem;border-radius:8px;background:#f6f7fb;border:1px solid #e6e8f0;" + (gevonden[i] && klik ? "outline:3px solid #0f9d58;" : "");
    d.textContent = txt;
    if (klik) d.style.cursor = "pointer";
    return d;
  }
  function teken() {
    linksVak.innerHTML = ""; rechtsVak.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      linksVak.appendChild(cel(links[i], i, false));
      var r = cel(rechts[i], i, true);
      (function (index, el) { el.addEventListener("click", function () { klik(index); }); })(i, r);
      rechtsVak.appendChild(r);
    }
    regel.textContent = "Vind de " + K + " verschillen in het rechterplaatje. Gevonden: " + aantal + ".";
  }
  function klik(i) {
    if (afgelopen || gevonden[i]) return;
    if (rechts[i] !== links[i]) {
      gevonden[i] = true; aantal++; Speelhal.bezig(aantal);
      if (aantal === K) { afgelopen = true; Speelhal.klaar({ score: aantal, tijdMs: Date.now() - beginTijd, gewonnen: true, detail: "alle " + K + " verschillen gevonden" }); }
      teken();
    }
  }
  window.spelOpnieuw = nieuw; nieuw();
})();
