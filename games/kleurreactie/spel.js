// Kleurreactie: tik alleen de vakjes met de gevraagde kleur aan.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUREN = [
    { naam: "rood", css: "#e05252" },
    { naam: "blauw", css: "#3b82f6" },
    { naam: "groen", css: "#22a06b" },
    { naam: "geel", css: "#eab308" },
    { naam: "paars", css: "#8b5cf6" }
  ];
  var N = 4, doelrondes = 8;
  var kop = document.createElement("p");
  kop.className = "klad";
  vlak.appendChild(kop);
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 74px)";
  rooster.style.gap = "8px";
  vlak.appendChild(rooster);
  var tegels, doel, ronde, score, klaar, beginTijd, knoppen;

  function nieuw() {
    score = 0; ronde = 0; klaar = false; beginTijd = Date.now();
    Speelhal.bezig(0);
    nieuweRonde();
  }

  function nieuweRonde() {
    if (ronde >= doelrondes) return stop();
    doel = Math.floor(Math.random() * KLEUREN.length);
    tegels = [];
    knoppen = [];
    rooster.innerHTML = "";
    var doelAantal = 0;
    for (var i = 0; i < N * N; i++) {
      var k = Math.floor(Math.random() * KLEUREN.length);
      if (i < N && doelAantal < 2) { k = doel; doelAantal++; }
      tegels.push({ kleur: k, gedaan: false });
    }
    // garandeer minstens twee vakjes van de gezochte kleur
    for (var j = 0; doelAantal < N - 1; j++) {
      var idx = Math.floor(Math.random() * (N * N));
      if (tegels[idx].kleur !== doel) { tegels[idx].kleur = doel; doelAantal++; }
      if (j > 60) break;
    }
    tegels.forEach(function (t, idx) {
      var vak = document.createElement("button");
      vak.type = "button";
      vak.className = "knopje";
      vak.style.cssText = "width:74px;height:74px;border-radius:12px;background:" + KLEUREN[t.kleur].css + ";";
      vak.addEventListener("click", function () { tik(idx); });
      rooster.appendChild(vak);
      knoppen.push(vak);
    });
    teken();
  }

  function tik(idx) {
    if (klaar) return;
    var t = tegels[idx];
    if (t.gedaan) return;
    if (t.kleur === doel) {
      t.gedaan = true;
      knoppen[idx].style.opacity = "0.25";
      score += 10; Speelhal.bezig(score);
      if (tegels.filter(function (x) { return x.kleur === doel && !x.gedaan; }).length === 0) {
        ronde++; nieuweRonde();
      }
    } else {
      score = Math.max(0, score - 5);
      knoppen[idx].style.transform = "scale(0.9)";
      var k = idx;
      setTimeout(function () { if (knoppen[k]) knoppen[k].style.transform = "none"; }, 150);
    }
  }

  function teken() {
    kop.textContent = "Tik alles met de kleur: " + KLEUREN[doel].naam + "  (ronde " + (ronde + 1) + "/" + doelrondes + ")";
  }

  function stop() {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, zetten: doelrondes,
      gewonnen: true, detail: "alle " + doelrondes + " rondes gehaald" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
