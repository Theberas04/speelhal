// Memory met vertalingen: zoek de paren.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VOORRAAD = [{"sleutel":0,"tekst":"huis"},{"sleutel":0,"tekst":"house"},{"sleutel":1,"tekst":"boom"},{"sleutel":1,"tekst":"tree"},{"sleutel":2,"tekst":"fiets"},{"sleutel":2,"tekst":"bicycle"},{"sleutel":3,"tekst":"hond"},{"sleutel":3,"tekst":"dog"},{"sleutel":4,"tekst":"brood"},{"sleutel":4,"tekst":"bread"},{"sleutel":5,"tekst":"bloem"},{"sleutel":5,"tekst":"flower"}];
  var AANTAL_PAREN = VOORRAAD.length / 2;
  var KOLOMMEN = 4;
  var beginTijd = Date.now();
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + KOLOMMEN + ", 74px)";
  rooster.style.gap = "8px";
  rooster.style.justifyContent = "center";
  vlak.appendChild(rooster);
  var regel = document.createElement("p");
  regel.className = "klad";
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
    kaarten = schud(VOORRAAD.slice());
    open = []; vast = [];
    for (var i = 0; i < kaarten.length; i++) { open.push(false); vast.push(false); }
    zetten = 0; gevonden = 0; wacht = false; afgelopen = false; beginTijd = Date.now();
    regel.textContent = "Koppel elk Nederlands woord aan de Engelse vertaling.";
    Speelhal.bezig(0);
    teken();
  }
  function teken() {
    rooster.innerHTML = "";
    kaarten.forEach(function (kaart, i) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje";
      knop.style.cssText = "width:74px;height:74px;border-radius:12px;padding:0;font-weight:700;";
      if (vast[i]) knop.style.background = "#cdebd6";
      else if (open[i]) knop.style.background = "#ffffff";
      else knop.style.background = "#e8efff";
      if (vast[i] || open[i]) {
        if (kaart.kleur) knop.style.background = kaart.kleur;
        if (kaart.tekstkleur) knop.style.color = kaart.tekstkleur;
        knop.textContent = kaart.tekst || "";
        var t = (kaart.tekst || "").length;
        knop.style.fontSize = t > 6 ? "0.78rem" : (t > 2 ? "1.05rem" : "1.7rem");
      } else {
        knop.textContent = "?";
        knop.style.fontSize = "1.7rem";
      }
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
    if (kaarten[a].sleutel === kaarten[b].sleutel) {
      vast[a] = true; vast[b] = true; open[a] = false; open[b] = false;
      gevonden += 1;
      if (gevonden === AANTAL_PAREN) { afgelopen = true; einde(true); }
      teken();
      return;
    }
    wacht = true;
    setTimeout(function () { open[a] = false; open[b] = false; wacht = false; teken(); }, 700);
  }
  function einde(win) {
    regel.textContent = win ? "Alle paren gevonden in " + zetten + " zetten." : "Afgelopen.";
    Speelhal.klaar({ score: zetten, tijdMs: Date.now() - beginTijd, zetten: zetten, gewonnen: win,
      detail: zetten + " zetten" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
