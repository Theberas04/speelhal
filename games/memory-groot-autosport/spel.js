// Memory: zoek de kaartjes die bij elkaar horen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PAREN = [["race", "race"], ["pitstraat", "pitstraat"], ["band", "band"], ["motor", "motor"], ["bocht", "bocht"], ["eindstreep", "eindstreep"], ["coureur", "coureur"], ["snelheid", "snelheid"]];
  var DONKER = false;
  var kaarten, eerste, slot, zetten, klaar;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + 4 + ", 74px)";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Draai twee kaartjes om. Dezelfde twee zijn een paar.";
  vlak.appendChild(klad);

  function nieuw() {
    var lijst = [];
    for (var i = 0; i < PAREN.length; i++) {
      lijst.push({ p: i, tekst: PAREN[i][0] });
      lijst.push({ p: i, tekst: PAREN[i][1] });
    }
    for (var j = lijst.length - 1; j > 0; j--) {
      var r = Math.floor(Math.random() * (j + 1));
      var t = lijst[j]; lijst[j] = lijst[r]; lijst[r] = t;
    }
    kaarten = lijst.map(function (k) { return { tekst: k.tekst, p: k.p, open: false, klaar: false }; });
    eerste = null; slot = false; zetten = 0; klaar = false;
    Speelhal.bezig(0);
    teken();
    if (DONKER) {
      kaarten.forEach(function (k) { k.open = true; });
      teken();
      slot = true;
      setTimeout(function () {
        if (klaar) return;
        kaarten.forEach(function (k) { if (!k.klaar) k.open = false; });
        slot = false;
        teken();
      }, 1400);
    }
  }

  function klik(i) {
    if (slot || klaar) return;
    var k = kaarten[i];
    if (k.open || k.klaar) return;
    k.open = true;
    if (eerste === null) { eerste = i; teken(); return; }
    zetten++;
    Speelhal.bezig(zetten);
    var a = kaarten[eerste];
    if (a.p === k.p) {
      a.klaar = true; k.klaar = true; eerste = null;
      teken();
      controleer();
    } else {
      var vasthouden = eerste;
      eerste = null; slot = true;
      teken();
      setTimeout(function () {
        if (klaar) return;
        kaarten[vasthouden].open = false; kaarten[i].open = false;
        slot = false;
        teken();
      }, 750);
    }
  }

  function controleer() {
    var alles = true;
    for (var i = 0; i < kaarten.length; i++) if (!kaarten[i].klaar) alles = false;
    if (alles) {
      klaar = true;
      Speelhal.klaar({ score: Math.max(1, 200 - zetten * 2), zetten: zetten, gewonnen: true, detail: zetten + " zetten" });
    }
  }

  function teken() {
    rooster.innerHTML = "";
    kaarten.forEach(function (k, i) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje";
      knop.style.cssText = "width:74px;height:74px;font-weight:700;font-size:1rem;";
      if (k.open || k.klaar) {
        knop.textContent = k.tekst;
        knop.style.background = k.klaar ? "#e6f4ec" : "#fff";
        knop.style.color = k.klaar ? "#0f9d58" : "#1b1f2a";
        if (k.tekst.length > 4) knop.style.fontSize = ".82rem";
      } else {
        knop.textContent = "";
        knop.style.background = "#2563eb";
      }
      knop.addEventListener("click", function () { klik(i); });
      rooster.appendChild(knop);
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();