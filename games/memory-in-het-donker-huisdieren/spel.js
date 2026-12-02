// Memory in het donker: huisdieren: draai twee kaartjes om en zoek de paren.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["hond", "kat", "konijn", "hamster", "vis", "papegaai", "cavia", "schildpad", "muis", "rat"];
  var PAREN = 6;
  var DONKER = true;
  var KLOK = false;
  var zetten = 0, gevonden = 0, klaar = false, eerste = null, bezig = false, kaartjes = [];
  var begin = 0, klokLoop = null;

  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(4,minmax(70px,110px));gap:.5rem;";
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(rooster);
  vlak.appendChild(klad);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuw() {
    zetten = 0; gevonden = 0; klaar = false; eerste = null; bezig = false;
    clearInterval(klokLoop);
    var paren = schud(WOORDEN.slice(0, PAREN).concat(WOORDEN.slice(0, PAREN)));
    kaartjes = paren.map(function (w) { return { tekst: w, open: false, klaar: false }; });
    klad.textContent = DONKER ? "Even kijken... onthoud de kaartjes!" : "Draai twee kaartjes om en zoek de paren.";
    Speelhal.bezig(0);
    if (KLOK) { begin = Date.now(); klokLoop = setInterval(function () { if (!klaar) klad.textContent = "Tijd: " + Math.round((Date.now() - begin) / 1000) + " s -- zetten: " + zetten; }, 500); }
    if (DONKER) {
      bezig = true;
      kaartjes.forEach(function (k) { k.open = true; });
      teken();
      setTimeout(function () {
        if (klaar) return;
        kaartjes.forEach(function (k) { if (!k.klaar) k.open = false; });
        bezig = false;
        klad.textContent = "Draai twee kaartjes om en zoek de paren.";
        teken();
      }, 1600);
    } else {
      teken();
    }
  }

  function teken() {
    rooster.innerHTML = "";
    kaartjes.forEach(function (k, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      b.style.cssText = "min-height:66px;font-size:.85rem;padding:.3rem;display:grid;place-items:center;word-break:break-word;";
      if (k.klaar) { b.textContent = k.tekst; b.style.background = "#d8f3e2"; b.style.color = "#0f9d58"; }
      else if (k.open) { b.textContent = k.tekst; b.style.background = "#fff"; }
      else { b.textContent = "?"; b.style.background = "#eef1f9"; }
      b.addEventListener("click", function () { draai(i); });
      rooster.appendChild(b);
    });
  }

  function draai(i) {
    if (klaar || bezig) return;
    var k = kaartjes[i];
    if (k.open || k.klaar) return;
    k.open = true;
    teken();
    if (eerste === null) { eerste = i; return; }
    zetten += 1;
    Speelhal.bezig(zetten);
    var j = eerste; eerste = null;
    if (kaartjes[j].tekst === k.tekst) {
      kaartjes[j].klaar = true; k.klaar = true; gevonden += 1; teken();
      if (gevonden >= PAREN) einde();
    } else {
      bezig = true;
      setTimeout(function () {
        kaartjes[j].open = false; k.open = false; bezig = false; teken();
      }, 750);
    }
  }

  function einde() {
    klaar = true;
    clearInterval(klokLoop);
    var ms = begin ? Date.now() - begin : 0;
    klad.textContent = "Alle paren gevonden in " + zetten + " zetten!";
    Speelhal.klaar({ score: zetten, tijdMs: ms, zetten: zetten, gewonnen: true,
      detail: "alle " + PAREN + " paren in " + zetten + " zetten" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
