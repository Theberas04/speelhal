// Geheugen: boodschappenlijstje: wat moest er gekocht worden?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var POOL = ["🍞","🥛","🍎","🥕","🧀","🥚","🍌","🥦","🥦","🍚","🥕","🧄"];
  var LIJST = 6;
  var toonVak = document.createElement("div");
  toonVak.style.cssText = "display:flex;gap:10px;justify-content:center;min-height:80px;align-items:center;flex-wrap:wrap;";
  vlak.appendChild(toonVak);
  var regel = document.createElement("p"); regel.className = "klad"; vlak.appendChild(regel);
  var kiesVak = document.createElement("div");
  kiesVak.style.cssText = "display:flex;gap:10px;justify-content:center;margin-top:10px;flex-wrap:wrap;";
  vlak.appendChild(kiesVak);
  var klaarKnop, opLijst, keuzes, gekozen, klaarV;
  function schud(l) { for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = l[i]; l[i] = l[j]; l[j] = t; } return l; }
  function blok(t) { var d = document.createElement("div"); d.style.cssText = "width:60px;height:60px;display:flex;align-items:center;justify-content:center;font-size:1.7rem;background:#eef1f9;border-radius:12px;"; d.innerHTML = t; return d; }
  function nieuw() {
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
      if (klaarV) return;
      toonVak.innerHTML = "";
      regel.textContent = "Klik alles wat op het lijstje stond.";
      keuzes.forEach(function (t) {
        var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
        b.style.cssText = "width:60px;height:60px;font-size:1.7rem;border-radius:12px;";
        b.innerHTML = t;
        b.addEventListener("click", function () {
          if (klaarV) return;
          gekozen[t] = !gekozen[t];
          b.style.background = gekozen[t] ? "#cdebd6" : "#fff";
        });
        kiesVak.appendChild(b);
      });
      klaarKnop = document.createElement("button");
      klaarKnop.type = "button"; klaarKnop.className = "knopje klein";
      klaarKnop.textContent = "Klaar";
      klaarKnop.addEventListener("click", beoordeel);
      kiesVak.appendChild(klaarKnop);
    }, 2600);
  }
  function beoordeel() {
    if (klaarV) return;
    klaarV = true;
    var score = 0;
    keuzes.forEach(function (t) {
      var isOp = opLijst.indexOf(t) >= 0;
      if (gekozen[t] && isOp) score += 1;
      if (!gekozen[t] && !isOp) score += 1;
      if (gekozen[t] && !isOp) score -= 1;
    });
    if (score < 0) score = 0;
    Speelhal.bezig(score);
    regel.textContent = "Klaar: " + score + " punten.";
    Speelhal.klaar({ score: score, gewonnen: score >= 6, detail: score + " punten" });
  }
  window.spelOpnieuw = nieuw; nieuw();
})();
