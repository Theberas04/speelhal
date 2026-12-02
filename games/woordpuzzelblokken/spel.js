// Woordpuzzelblokken: wissel letters van plek tot het verborgen woord er staat.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [
    ["APPEL", "fruit"], ["STOEL", "meubel"], ["FIETS", "vervoer"], ["BLOEM", "plant"],
    ["REGEN", "weer"], ["SCHAAP", "dier"], ["WINTER", "seizoen"], ["KOEKJE", "lekkernij"],
    ["TUIN", "groen"], ["MELK", "drinken"]
  ];
  var ronde, orde, woord, gekozen, score, klaar, begin;
  var kop = document.createElement("h2");
  kop.style.cssText = "margin:0 0 .3rem;font-size:1.1rem;";
  var hint = document.createElement("p");
  hint.className = "klad";
  var raster = document.createElement("div");
  raster.className = "grid";
  raster.style.gap = "8px";
  var meld = document.createElement("p");
  meld.className = "klaar-melding";
  vlak.appendChild(kop); vlak.appendChild(hint); vlak.appendChild(raster); vlak.appendChild(meld);

  function nieuw() {
    klaar = false; score = 0; ronde = 0; begin = Date.now();
    startRonde();
  }

  function startRonde() {
    if (ronde >= WOORDEN.length) return einde();
    gekozen = -1; meld.textContent = "";
    woord = WOORDEN[ronde][0];
    kop.textContent = "Woord " + (ronde + 1) + " van " + WOORDEN.length + "  (score " + score + ")";
    hint.textContent = "Soort: " + WOORDEN[ronde][1] + "  -  " + woord.length + " letters";
    orde = woord.split("");
    for (var a = orde.length - 1; a > 0; a--) {
      var b = Math.floor(Math.random() * (a + 1)), t = orde[a]; orde[a] = orde[b]; orde[b] = t;
    }
    if (orde.join("") === woord) { var t2 = orde[0]; orde[0] = orde[1]; orde[1] = t2; }
    Speelhal.bezig(score);
    teken();
  }

  function teken() {
    raster.innerHTML = "";
    orde.forEach(function (letter, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      b.style.cssText = "width:56px;height:56px;font-size:1.4rem;font-weight:700;border-radius:10px;" +
        (i === gekozen ? "background:#2563eb;color:#fff;" : "background:#fff;");
      b.textContent = letter;
      b.addEventListener("click", function () { kies(i); });
      raster.appendChild(b);
    });
  }

  function kies(i) {
    if (klaar) return;
    if (gekozen === -1) { gekozen = i; teken(); return; }
    if (gekozen === i) { gekozen = -1; teken(); return; }
    var t = orde[gekozen]; orde[gekozen] = orde[i]; orde[i] = t;
    gekozen = -1;
    teken();
    if (orde.join("") === woord) {
      score += 100;
      ronde++;
      meld.textContent = "Goed! " + woord;
      setTimeout(startRonde, 500);
    }
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: true, detail: "alle " + WOORDEN.length + " woorden gelegd" });
    kop.textContent = "Klaar! Score " + score;
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
