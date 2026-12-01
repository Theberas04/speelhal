// Woorden onthouden: onthoud de woorden en tik ze in volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["appel","stoel","fiets","regen","tafel","brood","lamp","schaar","gras","wolk","steen","brief"];
  var RONDES = [3, 4, 5, 6];
  var ronde = 0, woorden = [], invoer = 0, score = 0, fase = "kijk", afgelopen = false, timer = null;

  var lijst = document.createElement("div");
  lijst.style.cssText = "font-size:1.3rem;font-weight:600;min-height:2rem;text-align:center;";
  vlak.appendChild(lijst);

  var regel = document.createElement("p");
  regel.className = "klad";
  vlak.appendChild(regel);

  var knoppenVak = document.createElement("div");
  knoppenVak.className = "grid";
  knoppenVak.style.gridTemplateColumns = "repeat(4, 96px)";
  knoppenVak.style.gap = "8px";
  vlak.appendChild(knoppenVak);

  function schud(l) {
    for (var i = l.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = l[i]; l[i] = l[j]; l[j] = t;
    }
    return l;
  }

  function nieuw() {
    ronde = 0; score = 0; afgelopen = false;
    if (timer) { clearTimeout(timer); timer = null; }
    Speelhal.bezig(0);
    rondeStarten();
  }

  function rondeStarten() {
    fase = "kijk";
    invoer = 0;
    var pool = schud(WOORDEN.slice());
    woorden = pool.slice(0, RONDES[ronde]);
    lijst.textContent = woorden.join("  \u2022  ");
    regel.textContent = "Onthoud deze " + woorden.length + " woorden...";
    knoppenVak.innerHTML = "";
    if (timer) clearTimeout(timer);
    timer = setTimeout(toonKnoppen, 1200 + woorden.length * 500);
  }

  function toonKnoppen() {
    fase = "doe";
    lijst.textContent = "tik ze in dezelfde volgorde";
    regel.textContent = "Kies in volgorde: 0 van " + woorden.length + ".";
    var opties = woorden.slice();
    var extra = WOORDEN.filter(function (w) { return woorden.indexOf(w) < 0; });
    schud(extra);
    opties = opties.concat(extra.slice(0, 4));
    schud(opties);
    knoppenVak.innerHTML = "";
    opties.forEach(function (w) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje klein";
      b.textContent = w;
      b.addEventListener("click", function () { kies(w); });
      knoppenVak.appendChild(b);
    });
  }

  function kies(w) {
    if (afgelopen || fase !== "doe") return;
    if (w !== woorden[invoer]) {
      afgelopen = true;
      Speelhal.klaar({ score: score, tijdMs: null, gewonnen: false,
        detail: score + " woorden in volgorde onthouden" });
      regel.textContent = "Mis! Je onthield " + score + " woorden.";
      return;
    }
    invoer += 1;
    score += 1;
    Speelhal.bezig(score);
    regel.textContent = "Kies in volgorde: " + invoer + " van " + woorden.length + ".";
    if (invoer === woorden.length) {
      if (ronde === RONDES.length - 1) {
        afgelopen = true;
        Speelhal.klaar({ score: score, tijdMs: null, gewonnen: true,
          detail: "alle rondes gehaald met " + score + " woorden" });
        regel.textContent = "Alle rondes gehaald!";
        return;
      }
      ronde += 1;
      fase = "kijk";
      knoppenVak.innerHTML = "";
      lijst.textContent = "Goed!";
      if (timer) clearTimeout(timer);
      timer = setTimeout(rondeStarten, 800);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
