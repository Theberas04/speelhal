// Kwartet: verzamel telkens vier kaarten van hetzelfde onderwerp.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var SETS = [["voetbal", "tennisbal", "basketbal", "stuiterbal"], ["fiets", "step", "skeelers", "skateboard"], ["knikker", "hoepel", "boemerang", "frisbee"], ["verstoppertje", "tikkertje", "touwtjespringen", "hinkelen"], ["schommel", "glijbaan", "wip", "klimrek"], ["hut", "kampvuur", "picknick", "vlieger"]];
  var kaarten, stapel, zetten, score, klaar, begin;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(4, minmax(0, 1fr))";
  rooster.style.gap = "7px";
  rooster.style.maxWidth = "440px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function schud(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function nieuw() {
    kaarten = [];
    SETS.forEach(function (set, s) {
      set.forEach(function (w) { kaarten.push({ w: w, s: s, weg: false }); });
    });
    schud(kaarten);
    stapel = []; zetten = 0; score = 0; klaar = false; begin = Date.now();
    klad.textContent = "Verzamel vier kaarten van hetzelfde onderwerp.";
    Speelhal.bezig(0);
    teken();
  }

  function klik(i) {
    var k = kaarten[i];
    if (klaar || k.weg || stapel.indexOf(i) >= 0) return;
    zetten++;
    if (!stapel.length) { stapel.push(i); teken(); return; }
    if (kaarten[stapel[0]].s === k.s) {
      stapel.push(i);
      if (stapel.length === 4) {
        stapel.forEach(function (j) { kaarten[j].weg = true; });
        score++; stapel = [];
        klad.textContent = score + " van " + SETS.length + " kwartetten verzameld.";
        Speelhal.bezig(score);
      }
      teken();
      if (score === SETS.length) eindig();
    } else {
      stapel = [];
      klad.textContent = "Dat hoort bij een ander onderwerp. Begin een nieuwe set.";
      teken();
    }
  }

  function eindig() {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({ score: SETS.length, tijdMs: Date.now() - begin, zetten: zetten,
      gewonnen: true, detail: "alle kwartetten in " + zetten + " tikken" });
  }

  function teken() {
    rooster.innerHTML = "";
    kaarten.forEach(function (k, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      b.style.cssText = "aspect-ratio:auto;min-height:56px;font-size:.85rem;font-weight:600;padding:4px;border-radius:9px;" +
        (k.weg ? "background:#0f9d58;color:#fff;border-color:#0f9d58;" :
          (stapel.indexOf(i) >= 0 ? "background:#dbeafe;border-color:#2563eb;" : ""));
      b.textContent = k.w;
      b.disabled = k.weg;
      b.addEventListener("click", function () { klik(i); });
      rooster.appendChild(b);
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
