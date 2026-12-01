// Memory met muziek: paren die hetzelfde klinken.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VOORRAAD = [{"sleutel": 0, "tekst": "♪"}, {"sleutel": 0, "tekst": "♪"}, {"sleutel": 1, "tekst": "♪"}, {"sleutel": 1, "tekst": "♪"}, {"sleutel": 2, "tekst": "♪"}, {"sleutel": 2, "tekst": "♪"}, {"sleutel": 3, "tekst": "♪"}, {"sleutel": 3, "tekst": "♪"}, {"sleutel": 4, "tekst": "♪"}, {"sleutel": 4, "tekst": "♪"}, {"sleutel": 5, "tekst": "♪"}, {"sleutel": 5, "tekst": "♪"}];
  var AANTAL_PAREN = VOORRAAD.length / 2;
  var beginTijd = Date.now();

  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(4, 74px)";
  rooster.style.gap = "8px";
  rooster.style.justifyContent = "center";
  vlak.appendChild(rooster);

  var regel = document.createElement("p");
  regel.className = "klad";
  regel.textContent = "Draai een kaart om en luister: paren klinken gelijk.";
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
      if (vast[i] || open[i]) {
        if (kaart.kleur) { knop.style.background = kaart.kleur; knop.textContent = ""; }
        else { knop.textContent = kaart.tekst; }
      } else {
        knop.textContent = "?";
      }
      knop.addEventListener("click", function () { draai(i); });
      rooster.appendChild(knop);
    });
  }

  function speel(kaart) { var ctx = null; function speel(kaart) { try { if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)(); var o = ctx.createOscillator(), g = ctx.createGain(); o.type = "sine"; o.frequency.value = [262, 294, 330, 349, 392, 440][kaart.sleutel]; g.gain.value = 0.06; o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.3); } catch (e) {} } }

  function draai(i) {
    if (afgelopen || wacht || open[i] || vast[i]) return;
    open[i] = true;
    speel(kaarten[i]);
    teken();
    var om = [];
    for (var k = 0; k < kaarten.length; k++) if (open[k] && !vast[k]) om.push(k);
    if (om.length < 2) return;
    zetten += 1;
    Speelhal.bezig(zetten);
    var a = om[0], b = om[1];
    if (kaarten[a].sleutel === kaarten[b].sleutel) {
      vast[a] = true; vast[b] = true;
      open[a] = false; open[b] = false;
      gevonden += 1;
      if (gevonden === AANTAL_PAREN) { afgelopen = true; einde(true); }
      teken();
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
      gewonnen: win, detail: "zetten + \" zetten\"" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
