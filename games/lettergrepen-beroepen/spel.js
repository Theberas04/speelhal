// Lettergrepen: tik de lettergrepen van het beroep in de juiste volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [
    { woord: "BAKKER", delen: ["BAK", "KER"] },
    { woord: "LERAAR", delen: ["LE", "RAAR"] },
    { woord: "DOKTER", delen: ["DOK", "TER"] },
    { woord: "PILOOT", delen: ["PI", "LOOT"] },
    { woord: "SLAGER", delen: ["SLA", "GER"] },
    { woord: "VISSER", delen: ["VIS", "SER"] },
    { woord: "TUINMAN", delen: ["TUIN", "MAN"] },
    { woord: "SCHILDER", delen: ["SCHIL", "DER"] },
    { woord: "KAPPER", delen: ["KAP", "PER"] },
    { woord: "BRANDWEER", delen: ["BRAND", "WEER"] },
    { woord: "TIMMERMAN", delen: ["TIM", "MER", "MAN"] },
    { woord: "JOURNALIST", delen: ["JOUR", "NA", "LIST"] }
  ];

  var kop = document.createElement("p");
  kop.className = "klad";
  vlak.appendChild(kop);
  var doelvak = document.createElement("div");
  doelvak.style.cssText = "font-size:1.4rem;letter-spacing:.1em;font-weight:700;text-align:center;min-height:40px";
  vlak.appendChild(doelvak);
  var bouwvak = document.createElement("div");
  bouwvak.style.cssText = "display:flex;gap:8px;justify-content:center;flex-wrap:wrap;min-height:46px;margin:.5rem 0";
  vlak.appendChild(bouwvak);
  var deelvak = document.createElement("div");
  deelvak.style.cssText = "display:flex;gap:8px;justify-content:center;flex-wrap:wrap";
  vlak.appendChild(deelvak);

  var RONDEN = 6;
  var rij, ronde, delen, gekozen, start, klaar;

  function beeld() {
    kop.textContent = "Woord " + (ronde + 1) + " van " + RONDEN + " -- tik de lettergrepen in de juiste volgorde.";
    doelvak.textContent = rij[ronde].delen.map(function (d) { return "_".repeat(d.length); }).join(" ");
    doelvak.style.letterSpacing = ".1em";
    bouwvak.innerHTML = ""; deelvak.innerHTML = "";
    gekozen.forEach(function (d, i) {
      var k = document.createElement("button");
      k.type = "button"; k.className = "knopje klein";
      k.style.cssText = "padding:.5rem .8rem;font-weight:700";
      k.textContent = d;
      k.addEventListener("click", function () { gekozen.splice(i, 1); beeld(); });
      bouwvak.appendChild(k);
    });
    delen.forEach(function (d) {
      var k = document.createElement("button");
      k.type = "button"; k.className = "knopje klein";
      k.style.cssText = "padding:.6rem 1rem;font-weight:700;font-size:1.1rem";
      k.textContent = d;
      k.addEventListener("click", function () { kies(d); });
      deelvak.appendChild(k);
    });
  }

  function kies(d) {
    if (klaar) return;
    gekozen.push(d);
    if (gekozen.length === rij[ronde].delen.length) {
      if (gekozen.join("") === rij[ronde].delen.join("")) {
        ronde++;
        if (ronde >= RONDEN) return stop(true);
        gekozen = []; delen = schud(rij[ronde].delen.slice());
      } else {
        gekozen = [];
      }
    }
    Speelhal.bezig(ronde);
    beeld();
  }

  function schud(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function stop(gewonnen) {
    klaar = true;
    var ms = Date.now() - start;
    Speelhal.klaar({ score: Math.round(ms / 1000), tijdMs: ms, zetten: RONDEN, gewonnen: gewonnen,
      detail: RONDEN + " beroepen in lettergrepen in " + Math.round(ms / 1000) + " s" });
  }

  function nieuw() {
    var g = WOORDEN.slice();
    for (var i = g.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = g[i]; g[i] = g[j]; g[j] = t; }
    rij = g.slice(0, RONDEN);
    ronde = 0; gekozen = []; delen = schud(rij[0].delen.slice());
    klaar = false; start = Date.now();
    Speelhal.bezig(0);
    beeld();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
