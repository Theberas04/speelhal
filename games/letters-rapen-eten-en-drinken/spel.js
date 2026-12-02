// Letters rapen: eten en drinken. Tik letters en maak een woord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["thee", "kaas", "soep", "melk", "koek", "zout", "appel", "water", "rijst", "pasta", "boter", "brood", "suiker", "banaan", "tomaat", "honing", "yoghurt", "fruit", "groente", "aardbei", "koffie", "limonade", "aardappel", "boon", "chocolade"];
  var score, tijd, klaar, gebouwd, pool, klokLoop;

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
  function maakPool() {
    var w = WOORDEN[Math.floor(Math.random() * WOORDEN.length)];
    return schud(w.split(""));
  }

  function nieuw() {
    score = 0; tijd = 60; klaar = false; gebouwd = ""; pool = maakPool();
    Speelhal.bezig(0);
    teken();
    clearInterval(klokLoop);
    klokLoop = setInterval(function () {
      tijd--;
      if (tijd <= 0) einde();
      else klad.textContent = "Nog " + tijd + " seconden -- score " + score;
    }, 1000);
    klad.textContent = "Nog 60 seconden -- score 0";
  }

  function teken() {
    scherm.innerHTML = "";
    var bouw = document.createElement("div");
    bouw.style.cssText = "min-height:2.4rem;font:700 1.5rem system-ui;letter-spacing:.2rem;padding:.3rem .8rem;" +
      "border:1px dashed #cbd2e0;border-radius:10px;width:100%;text-align:center";
    bouw.textContent = gebouwd || "...";
    scherm.appendChild(bouw);

    var vak = document.createElement("div");
    vak.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;justify-content:center";
    pool.forEach(function (ch, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      b.style.cssText = "width:52px;height:52px;font:700 1.2rem system-ui;border-radius:10px";
      b.textContent = ch;
      (function (index) { b.addEventListener("click", function () { kies(index); }); })(i);
      vak.appendChild(b);
    });
    scherm.appendChild(vak);

    var rij = document.createElement("div");
    rij.style.cssText = "display:flex;gap:8px;justify-content:center";
    var klaarKnop = document.createElement("button");
    klaarKnop.type = "button";
    klaarKnop.className = "knopje klein";
    klaarKnop.textContent = "Woord klaar";
    klaarKnop.addEventListener("click", klaarWoord);
    rij.appendChild(klaarKnop);
    var wis = document.createElement("button");
    wis.type = "button";
    wis.className = "knopje klein";
    wis.textContent = "Wissen";
    wis.addEventListener("click", function () { if (!klaar) { gebouwd = ""; teken(); } });
    rij.appendChild(wis);
    scherm.appendChild(rij);
  }

  function kies(i) {
    if (klaar) return;
    gebouwd += pool[i];
    teken();
  }

  function klaarWoord() {
    if (klaar) return;
    if (gebouwd.length >= 3 && WOORDEN.indexOf(gebouwd) >= 0) {
      score += 10; Speelhal.bezig(score);
      klad.textContent = "Goed woord: " + gebouwd + "!";
      gebouwd = ""; pool = maakPool(); teken();
    } else {
      score = Math.max(0, score - 3); Speelhal.bezig(score);
      klad.textContent = "Dat is geen woord uit het thema.";
      gebouwd = ""; teken();
    }
  }

  function einde() {
    klaar = true;
    clearInterval(klokLoop);
    klad.textContent = "Klaar: " + score + " punten.";
    Speelhal.klaar({ score: score, tijdMs: (60 - Math.max(0, tijd)) * 1000, gewonnen: score > 0, detail: score + " punten" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
