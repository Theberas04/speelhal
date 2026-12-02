// Wat hoort er niet bij? eten en drinken. Wijs het woord aan dat er niet bij past.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var THEMA = ["ei", "sap", "vis", "jam", "thee", "kaas", "soep", "melk", "koek", "zout", "appel", "water", "rijst", "pasta", "boter", "brood", "suiker", "banaan", "tomaat", "honing", "yoghurt", "fruit", "groente", "aardbei", "koffie", "limonade", "aardappel", "sla", "boon", "chocolade"];
  var ANDERS = ["stoel", "fiets", "wolk", "gitaar", "lamp", "trein", "toren", "stoep", "kast", "bril", "school", "raam"];
  var RONDES = 10;
  var ronde, score, klaar, opties, goedIndex;

  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function schud(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function nieuw() { ronde = 0; score = 0; klaar = false; Speelhal.bezig(0); toon(); }

  function toon() {
    scherm.innerHTML = "";
    if (ronde >= RONDES) { einde(); return; }
    var drie = schud(THEMA).slice(0, 3);
    var vreemd = ANDERS[Math.floor(Math.random() * ANDERS.length)];
    opties = schud(drie.concat([vreemd]));
    goedIndex = opties.indexOf(vreemd);

    var kop = document.createElement("div");
    kop.style.cssText = "font:600 .95rem system-ui;color:#6b7280";
    kop.textContent = "Ronde " + (ronde + 1) + " van " + RONDES + " -- score " + score;
    scherm.appendChild(kop);

    var titel = document.createElement("div");
    titel.style.cssText = "font:700 1.15rem system-ui;text-align:center";
    titel.textContent = "Welk woord hoort niet bij eten en drinken?";
    scherm.appendChild(titel);

    var vak = document.createElement("div");
    vak.style.cssText = "display:flex;flex-wrap:wrap;gap:10px;justify-content:center";
    opties.forEach(function (w, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje klein";
      b.style.cssText = "font-size:1.05rem";
      b.textContent = w;
      (function (index) { b.addEventListener("click", function () { kies(index); }); })(i);
      vak.appendChild(b);
    });
    scherm.appendChild(vak);
  }

  function kies(i) {
    if (klaar) return;
    if (i === goedIndex) { score += 10; Speelhal.bezig(score); klad.textContent = "Goed!"; }
    else { score = Math.max(0, score - 3); Speelhal.bezig(score); klad.textContent = "Nee, dat hoort er wel bij."; }
    ronde++;
    toon();
  }

  function einde() {
    klaar = true;
    klad.textContent = "Klaar: " + score + " punten.";
    Speelhal.klaar({ score: score, zetten: RONDES, gewonnen: score >= RONDES * 7, detail: score + " punten" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
