// Zoek het verschil in patronen: twee tegels, één verschil. Tik het vakje dat anders is.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 5, KLEUREN = ["#2563eb", "#e05a7a", "#0f9d58", "#d97706", "#7c3aed", "#0e7490"];
  var links = [], rechts = [], verschil = { x: 0, y: 0 }, klaar = false, begin = Date.now();
  var melding = document.createElement("p"); melding.className = "klad";
  var rij = document.createElement("div");
  rij.style.cssText = "display:flex;gap:14px;flex-wrap:wrap;justify-content:center;";
  vlak.appendChild(rij); vlak.appendChild(melding);

  function tussen(l, h) { return l + Math.floor(Math.random() * (h - l + 1)); }
  function grid(naam) {
    var d = document.createElement("div");
    d.setAttribute("data-kant", naam);
    d.className = "grid";
    d.style.cssText = "grid-template-columns:repeat(" + N + ",44px);gap:3px;";
    rij.appendChild(d);
    return d;
  }
  function tekenGrid(doel, kleuren) {
    doel.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      var t = document.createElement("div");
      t.style.cssText = "width:44px;height:44px;border-radius:6px;background:" + kleuren[i] + ";";
      (function (idx) { t.addEventListener("click", function () { kies(idx); }); })(i);
      doel.appendChild(t);
    }
  }
  function kies(i) {
    if (klaar) return;
    var x = i % N, y = Math.floor(i / N);
    if (x === verschil.x && y === verschil.y) {
      klaar = true; melding.textContent = "Gevonden!";
      Speelhal.klaar({ score: 1, tijdMs: Date.now() - begin, zetten: 1, gewonnen: true, detail: "het verschil gevonden" });
    } else { melding.textContent = "Nee, daar is niets anders."; }
  }
  function nieuw() {
    links = []; rechts = [];
    for (var i = 0; i < N * N; i++) { var k = KLEUREN[tussen(0, KLEUREN.length - 1)]; links.push(k); rechts.push(k); }
    verschil = { x: tussen(0, N - 1), y: tussen(0, N - 1) };
    var idx = verschil.y * N + verschil.x;
    var nieuwK = KLEUREN[tussen(0, KLEUREN.length - 1)];
    while (nieuwK === links[idx]) nieuwK = KLEUREN[tussen(0, KLEUREN.length - 1)];
    rechts[idx] = nieuwK;
    rij.innerHTML = "";
    tekenGrid(grid("links"), links);
    tekenGrid(grid("rechts"), rechts);
    klaar = false; begin = Date.now(); Speelhal.bezig(0); melding.textContent = "Tik het vakje dat in de rechter tegel anders is.";
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
