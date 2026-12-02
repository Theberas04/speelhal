// Onthoud de boodschappenlijst: Onthoud de lijst en tik hem na.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var POOL = ["melk", "brood", "eieren", "kaas", "appels", "wortels", "bloem", "suiker", "rijst", "tomaat", "boter", "honing"];
  var LIJST = 6;
  var toonVak = document.createElement("div");
  toonVak.style.cssText = "display:flex;gap:10px;justify-content:center;min-height:52px;align-items:center;flex-wrap:wrap;";
  vlak.appendChild(toonVak);
  var regel = document.createElement("p"); regel.className = "klad"; vlak.appendChild(regel);
  var kiesVak = document.createElement("div");
  kiesVak.style.cssText = "display:flex;gap:10px;justify-content:center;margin-top:10px;flex-wrap:wrap;";
  vlak.appendChild(kiesVak);
  var opLijst, keuzes, gekozen, klaarV, generatie = 0;

  function schud(l) { for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = l[i]; l[i] = l[j]; l[j] = t; } return l; }
  function blok(t) { var d = document.createElement("div"); d.style.cssText = "width:auto;padding:10px 14px;display:flex;align-items:center;justify-content:center;font:600 .95rem system-ui;background:#eef1f9;border-radius:12px;"; d.textContent = t; return d; }
  function nieuw() {
    generatie++;
    var mijnGen = generatie;
    klaarV = false; Speelhal.bezig(0);
    var pool = schud(POOL.slice());
    opLijst = pool.slice(0, LIJST);
    var niet = pool.slice(LIJST, LIJST + 4);
    keuzes = schud(opLijst.slice(0, 4).concat(niet));
    gekozen = {};
    toonVak.innerHTML = ""; kiesVak.innerHTML = "";
    regel.textContent = "Onthoud het boodschappenlijstje...";
    opLijst.forEach(function (t) { toonVak.appendChild(blok(t)); });
    setTimeout(function () {
      if (mijnGen !== generatie || klaarV) return;
      toonVak.innerHTML = "";
      regel.textContent = "Klik alles wat op het lijstje stond.";
      keuzes.forEach(function (t) {
        var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein";
        b.style.cssText = "font-size:.95rem;font-weight:600;"; b.textContent = t;
        b.addEventListener("click", function () {
          if (klaarV) return;
          gekozen[t] = !gekozen[t];
          b.style.background = gekozen[t] ? "#cdebd6" : "#fff";
        });
        kiesVak.appendChild(b);
      });
      var klaarKnop = document.createElement("button"); klaarKnop.type = "button"; klaarKnop.className = "knopje klein";
      klaarKnop.textContent = "Klaar"; klaarKnop.addEventListener("click", beoordeel); kiesVak.appendChild(klaarKnop);
    }, 3000);
  }
  function beoordeel() {
    if (klaarV) return;
    klaarV = true;
    var score = 0, fout = 0;
    keuzes.forEach(function (t) {
      var isOp = opLijst.indexOf(t) >= 0;
      if (gekozen[t] && isOp) score += 1;
      if (!gekozen[t] && !isOp) score += 1;
      if (gekozen[t] && !isOp) fout += 1;
    });
    if (score < 0) score = 0;
    Speelhal.bezig(score);
    regel.textContent = "Klaar: " + score + " punten (" + fout + " fout).";
    Speelhal.klaar({ score: score, zetten: fout, gewonnen: score >= 6, detail: score + " punten, " + fout + " fout" });
  }
  window.spelOpnieuw = nieuw; nieuw();
})();
