// Memory voor twee spelers: om de beurt, wie heeft de meeste paren?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var TEKENS = ["\uD83C\uDF4E","\uD83C\uDF4C","\uD83C\uDF47","\uD83C\uDF53","\uD83C\uDF52","\uD83C\uDF51","\uD83E\uDD5D","\uD83C\uDF4D"];
  var kaarten, open, vast, punten, actief, zetten, wacht, afgelopen;

  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(4, 74px)";
  rooster.style.gap = "8px";
  rooster.style.justifyContent = "center";
  vlak.appendChild(rooster);

  var regel = document.createElement("p");
  regel.className = "klad";
  vlak.appendChild(regel);

  function schud(lijst) {
    for (var i = lijst.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = lijst[i]; lijst[i] = lijst[j]; lijst[j] = t;
    }
    return lijst;
  }

  function nieuw() {
    var items = [];
    TEKENS.forEach(function (t, i) { items.push({ sleutel: i, tekst: t }); items.push({ sleutel: i, tekst: t }); });
    kaarten = schud(items);
    open = []; vast = [];
    for (var i = 0; i < kaarten.length; i++) { open.push(false); vast.push(false); }
    punten = [0, 0]; actief = 0; zetten = 0; wacht = false; afgelopen = false;
    toonBeurt();
    teken();
  }

  function toonBeurt() {
    regel.textContent = "Speler " + (actief + 1) + " is aan de beurt -- stand " + punten[0] + " - " + punten[1] + ".";
    Speelhal.bezig(punten[0] * 10);
  }

  function teken() {
    rooster.innerHTML = "";
    kaarten.forEach(function (kaart, i) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje";
      knop.style.cssText = "width:74px;height:74px;font-size:1.7rem;border-radius:12px;padding:0;" +
        "background:" + (vast[i] ? "#cdebd6" : (open[i] ? "#ffffff" : "#e8efff")) + ";";
      knop.textContent = (vast[i] || open[i]) ? kaart.tekst : "?";
      knop.addEventListener("click", function () { draai(i); });
      rooster.appendChild(knop);
    });
  }

  function draai(i) {
    if (afgelopen || wacht || open[i] || vast[i]) return;
    open[i] = true;
    teken();
    var om = [];
    for (var k = 0; k < kaarten.length; k++) if (open[k] && !vast[k]) om.push(k);
    if (om.length < 2) return;
    zetten += 1;
    var a = om[0], b = om[1];
    if (kaarten[a].sleutel === kaarten[b].sleutel) {
      vast[a] = true; vast[b] = true; open[a] = false; open[b] = false;
      punten[actief] += 1;
      var klaar = vast.every(function (v) { return v; });
      if (klaar) {
        afgelopen = true;
        var win = punten[0] > punten[1];
        Speelhal.klaar({ score: punten[0] * 10, tijdMs: null, zetten: zetten, gewonnen: win,
          detail: "eindstand " + punten[0] + " - " + punten[1] });
        return;
      }
      toonBeurt();
      teken();
      return;
    }
    wacht = true;
    setTimeout(function () {
      open[a] = false; open[b] = false; wacht = false; actief = 1 - actief;
      toonBeurt(); teken();
    }, 750);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
