// Blokkenbouwpuzzel: haal blokken uit de toren zonder dat het zwaartepunt buiten de voet valt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 12, DOEL = 7, HALFVOET = 34;
  var blokken, klaar, weg, begin;
  var houder = document.createElement("div");
  houder.style.cssText = "position:relative;width:260px;height:" + (AANTAL * 24 + 40) + "px;";
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  vlak.appendChild(houder); vlak.appendChild(uitleg);

  function nieuw() {
    klaar = false; weg = 0; begin = Date.now(); blokken = []; houder.innerHTML = "";
    for (var i = 0; i < AANTAL; i++) {
      var b = { offset: (Math.random() * 2 - 1) * 26, stuk: false, y: i };
      blokken.push(b);
    }
    teken();
    uitleg.textContent = "Tik op een blok om het weg te halen. Blijf het zwaartepunt boven de voet houden.";
    Speelhal.bezig(0);
  }

  function zwaartepunt() {
    var som = 0, n = 0;
    blokken.forEach(function (b) { if (!b.stuk) { som += b.offset; n++; } });
    return n ? som / n : 0;
  }

  function teken() {
    houder.innerHTML = "";
    blokken.forEach(function (b) {
      if (b.stuk) return;
      var el = document.createElement("div");
      el.style.cssText = "position:absolute;left:" + (130 - 60 + b.offset) + "px;bottom:" + (b.y * 24) + "px;" +
        "width:120px;height:22px;border-radius:4px;background:linear-gradient(180deg,#c9a06a,#a97c45);" +
        "border:1px solid #8a6636;cursor:pointer;";
      el.addEventListener("click", function () { haal(b); });
      houder.appendChild(el);
    });
    // voet
    var voet = document.createElement("div");
    voet.style.cssText = "position:absolute;left:" + (130 - HALFVOET) + "px;bottom:0;width:" + (HALFVOET * 2) +
      "px;height:8px;background:#4b5563;border-radius:3px;";
    houder.appendChild(voet);
    // zwaartepunt-lijn
    var zl = document.createElement("div");
    zl.style.cssText = "position:absolute;left:" + (130 + zwaartepunt()) + "px;top:0;width:2px;height:100%;background:#c0272d;opacity:.7;";
    houder.appendChild(zl);
  }

  function haal(b) {
    if (klaar || b.stuk) return;
    b.stuk = true; weg++;
    Speelhal.bezig(weg * 100);
    teken();
    if (Math.abs(zwaartepunt()) > HALFVOET) return val();
    if (weg >= DOEL) return win();
  }

  function val() {
    klaar = true;
    Speelhal.klaar({ score: weg * 100, tijdMs: Date.now() - begin, zetten: weg, gewonnen: false, detail: "de toren viel om na " + weg + " blokken" });
  }
  function win() {
    klaar = true;
    Speelhal.klaar({ score: weg * 100 + 300, tijdMs: Date.now() - begin, zetten: weg, gewonnen: true, detail: "toren bleef staan met " + weg + " blokken weg" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
