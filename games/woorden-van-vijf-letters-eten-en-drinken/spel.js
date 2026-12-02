// Woorden van vijf letters: eten en drinken. Tik de letters in de goede volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["appel", "water", "rijst", "pasta", "boter", "brood", "fruit"];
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
    return w.split("");
  }

  function nieuw() {
    score = 0; tijd = 60; klaar = false; gebouwd = []; pool = schud(maakPool());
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
    bouw.style.cssText = "min-height:2.6rem;font:700 1.6rem system-ui;letter-spacing:.35rem;padding:.3rem .8rem;" +
      "border:1px dashed #cbd2e0;border-radius:10px;width:100%;text-align:center";
    bouw.textContent = gebouwd.map(function (i) { return pool[i]; }).join("") || ".....";
    scherm.appendChild(bouw);

    var vak = document.createElement("div");
    vak.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;justify-content:center";
    pool.forEach(function (ch, i) {
      var alGehad = gebouwd.indexOf(i) >= 0;
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      b.style.cssText = "width:56px;height:56px;font:700 1.3rem system-ui;border-radius:10px;opacity:" + (alGehad ? ".35" : "1");
      b.textContent = ch;
      (function (index) { b.addEventListener("click", function () { kies(index); }); })(i);
      vak.appendChild(b);
    });
    scherm.appendChild(vak);

    var wis = document.createElement("button");
    wis.type = "button";
    wis.className = "knopje klein";
    wis.textContent = "Wissen";
    wis.addEventListener("click", function () { if (!klaar) { gebouwd = []; teken(); } });
    scherm.appendChild(wis);
  }

  function kies(i) {
    if (klaar || gebouwd.indexOf(i) >= 0 || gebouwd.length >= 5) return;
    gebouwd.push(i);
    var woord = gebouwd.map(function (k) { return pool[k]; }).join("");
    if (woord.length === 5) {
      if (WOORDEN.indexOf(woord) >= 0) {
        score += 10; Speelhal.bezig(score);
        klad.textContent = "Goed: " + woord + "!";
      } else {
        score = Math.max(0, score - 3); Speelhal.bezig(score);
        klad.textContent = woord + " is geen woord uit het thema.";
      }
      gebouwd = []; pool = schud(maakPool());
      teken();
      return;
    }
    teken();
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
