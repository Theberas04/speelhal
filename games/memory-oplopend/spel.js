// Memory oplopend: elk niveau komt er een paar bij.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var SYMBOLEN = ["🍎","🍌","🍇","🍓","🍒","🍑","🥝","🍍"];
  var LEVELS = [3, 4, 5, 6, 7, 8];
  var niveau = 0, totaalZetten = 0;
  var kaarten, open, vast, zetten, gevonden, wacht, afgelopen;

  var rooster = document.createElement("div");
  rooster.className = "grid";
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

  function niveauStarten() {
    var paren = LEVELS[niveau];
    var items = [];
    for (var i = 0; i < paren; i++) {
      items.push({ sleutel: i, tekst: SYMBOLEN[i] });
      items.push({ sleutel: i, tekst: SYMBOLEN[i] });
    }
    kaarten = schud(items);
    open = []; vast = [];
    for (var k = 0; k < kaarten.length; k++) { open.push(false); vast.push(false); }
    zetten = 0; gevonden = 0; wacht = false;
    rooster.style.gridTemplateColumns = "repeat(" + (paren <= 4 ? 4 : 5) + ", 70px)";
    regel.textContent = "Niveau " + (niveau + 1) + ": " + paren + " paren.";
    Speelhal.bezig(totaalZetten + zetten);
    teken();
  }

  function nieuw() {
    niveau = 0; totaalZetten = 0; afgelopen = false;
    niveauStarten();
  }

  function teken() {
    rooster.innerHTML = "";
    kaarten.forEach(function (kaart, i) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje";
      knop.style.cssText = "width:70px;height:70px;font-size:1.6rem;border-radius:12px;padding:0;" +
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
    Speelhal.bezig(totaalZetten + zetten);
    var a = om[0], b = om[1];
    if (kaarten[a].sleutel === kaarten[b].sleutel) {
      vast[a] = true; vast[b] = true; open[a] = false; open[b] = false;
      gevonden += 1;
      if (gevonden === LEVELS[niveau]) {
        totaalZetten += zetten;
        if (niveau === LEVELS.length - 1) {
          afgelopen = true;
          Speelhal.klaar({ score: totaalZetten, tijdMs: null, zetten: totaalZetten, gewonnen: true,
            detail: "alle " + LEVELS.length + " niveaus in " + totaalZetten + " zetten" });
        } else {
          niveau += 1;
          setTimeout(niveauStarten, 500);
        }
        return;
      }
      teken();
      return;
    }
    wacht = true;
    setTimeout(function () { open[a] = false; open[b] = false; wacht = false; teken(); }, 700);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
