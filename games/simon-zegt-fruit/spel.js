// simon zegt: fruit: onthoud de reeks en herhaal hem, steeds één langer.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["appel", "banaan", "peer", "druif"];
  var KLEUREN = ["#34c37a", "#ef5350", "#f7c948", "#4a90e2"];
  var LICHT = ["#8ff0bd", "#ffb3b0", "#ffe89a", "#a9cdff"];
  var reeks, stand, mijnBeurt, bezig, score;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(2, minmax(96px, 140px))";
  rooster.style.gap = "10px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);
  var knoppen = [];

  WOORDEN.forEach(function (w, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "knopje";
    b.style.cssText = "min-height:84px;font-size:1rem;font-weight:700;border:0;border-radius:14px;background:" + KLEUREN[i] + ";color:#fff;";
    b.textContent = w;
    b.addEventListener("click", function () { tik(i); });
    rooster.appendChild(b);
    knoppen.push(b);
  });

  function licht(i, lang) {
    knoppen[i].style.background = LICHT[i];
    setTimeout(function () { knoppen[i].style.background = KLEUREN[i]; }, lang || 350);
  }

  function nieuw() {
    reeks = []; stand = 0; mijnBeurt = false; bezig = false; score = 0;
    klad.textContent = "Kijk goed naar de reeks.";
    Speelhal.bezig(0);
    volgendeRonde();
  }

  function volgendeRonde() {
    reeks.push(Math.floor(Math.random() * WOORDEN.length));
    stand = 0; mijnBeurt = false; bezig = true;
    klad.textContent = "Kijk... (reeks van " + reeks.length + ")";
    reeks.forEach(function (k, i) {
      setTimeout(function () {
        licht(k);
        if (i === reeks.length - 1) setTimeout(function () {
          mijnBeurt = true; bezig = false;
          klad.textContent = "Jouw beurt: tik de reeks.";
        }, 450);
      }, 650 * i + 350);
    });
  }

  function tik(i) {
    if (!mijnBeurt || bezig) return;
    licht(i, 180);
    if (reeks[stand] !== i) {
      mijnBeurt = false;
      klad.textContent = "Mis. Je haalde een reeks van " + (reeks.length - 1) + ".";
      Speelhal.klaar({ score: score, gewonnen: false, detail: "reeks van " + (reeks.length - 1) });
      return;
    }
    stand++;
    if (stand === reeks.length) {
      mijnBeurt = false; bezig = true;
      score = reeks.length * 10;
      Speelhal.bezig(score);
      klad.textContent = "Goed! De reeks wordt langer.";
      setTimeout(volgendeRonde, 900);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
