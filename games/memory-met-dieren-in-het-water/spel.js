// Memory met dieren in het water: Vissen en kikkers.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VOORRAAD = ["🐟", "🐠", "🐡", "🐙", "🦀", "🐬"];
  var AANTAL_PAREN = VOORRAAD.length;
  var beginTijd;

  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(4, 74px)";
  rooster.style.gap = "8px";
  rooster.style.justifyContent = "center";
  vlak.appendChild(rooster);

  var regel = document.createElement("p");
  regel.className = "klad";
  regel.textContent = "Zes paren: vind ze allemaal met zo weinig mogelijk zetten.";
  vlak.appendChild(regel);

  var kaarten, open, vast, zetten, gevonden, wacht, afgelopen;

  function schud(lijst) {
    for (var i = lijst.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = lijst[i]; lijst[i] = lijst[j]; lijst[j] = t;
    }
    return lijst;
  }

  function nieuw() {
    kaarten = schud(VOORRAAD.concat(VOORRAAD));
    open = []; vast = [];
    for (var i = 0; i < kaarten.length; i++) { open.push(false); vast.push(false); }
    zetten = 0; gevonden = 0; wacht = false; afgelopen = false; beginTijd = Date.now();
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    rooster.innerHTML = "";
    kaarten.forEach(function (kaart, i) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje";
      knop.style.cssText = "width:74px;height:74px;font-size:1.7rem;border-radius:12px;padding:0;";
      if (vast[i]) knop.style.background = "#cdebd6";
      else if (open[i]) knop.style.background = "#ffffff";
      else knop.style.background = "#e8efff";
      knop.textContent = (vast[i] || open[i]) ? kaart : "?";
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
    Speelhal.bezig(zetten);
    var a = om[0], b = om[1];
    if (kaarten[a] === kaarten[b]) {
      vast[a] = true; vast[b] = true;
      open[a] = false; open[b] = false;
      gevonden += 1;
      teken();
      if (gevonden === AANTAL_PAREN) { afgelopen = true; einde(true); }
      return;
    }
    wacht = true;
    setTimeout(function () {
      open[a] = false; open[b] = false;
      wacht = false;
      teken();
    }, 700);
  }

  function einde(win) {
    Speelhal.klaar({ score: zetten, tijdMs: Date.now() - beginTijd, zetten: zetten,
      gewonnen: win, detail: zetten + " zetten" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
