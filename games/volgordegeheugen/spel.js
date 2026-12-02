// Volgordegeheugen: de lichtjes knipperen in een reeks; tik ze daarna in dezelfde volgorde na.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUREN = ["#c0272d", "#0f9d58", "#2563eb", "#f59e0b"];
  var reeks, invoer, score, klaar, bezig, token = 0, begin;
  var kop = document.createElement("h2");
  kop.style.cssText = "margin:0 0 .3rem;font-size:1.05rem;";
  var grid = document.createElement("div");
  grid.style.cssText = "display:grid;grid-template-columns:repeat(2,110px);gap:12px;justify-content:center;";
  var meld = document.createElement("p");
  meld.className = "klad";
  vlak.appendChild(kop); vlak.appendChild(grid); vlak.appendChild(meld);
  var knoppen = [];

  for (var i = 0; i < 4; i++) {
    var b = document.createElement("div");
    b.style.cssText = "width:110px;height:110px;border-radius:14px;cursor:pointer;opacity:.45;transition:opacity .12s;background:" + KLEUREN[i] + ";";
    (function (idx) { b.addEventListener("click", function () { tik(idx); }); })(i);
    grid.appendChild(b); knoppen.push(b);
  }

  function nieuw() {
    token++;
    klaar = false; bezig = true; score = 0; reeks = []; begin = Date.now();
    volgende();
  }

  function volgende() {
    reeks.push(Math.floor(Math.random() * 4));
    kop.textContent = "Reeks van " + reeks.length + "  (score " + score + ")";
    meld.textContent = "Kijk goed...";
    speelAf();
  }

  function speelAf() {
    var mijn = token; bezig = true; invoer = [];
    var i = 0;
    function stap() {
      if (mijn !== token) return;
      if (i >= reeks.length) { bezig = false; meld.textContent = "Nu jij! Tik de reeks na."; return; }
      var k = knoppen[reeks[i]];
      k.style.opacity = "1";
      setTimeout(function () {
        if (mijn !== token) return;
        k.style.opacity = ".45";
        i++;
        setTimeout(stap, 200);
      }, 500);
    }
    setTimeout(stap, 500);
  }

  function tik(idx) {
    if (klaar || bezig) return;
    var k = knoppen[idx];
    k.style.opacity = "1"; setTimeout(function () { k.style.opacity = ".45"; }, 160);
    invoer.push(idx);
    var i = invoer.length - 1;
    if (invoer[i] !== reeks[i]) { return verlies(); }
    if (invoer.length === reeks.length) {
      score += reeks.length * 20;
      Speelhal.bezig(score);
      bezig = true;
      setTimeout(function () { if (token) volgende(); }, 700);
    }
  }

  function verlies() {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: false, detail: "je had een reeks van " + reeks.length });
    meld.textContent = "Mis! De reeks was " + reeks.length + " lang. Score " + score + ".";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
