// Memory in het donker: voertuigen -- de kaartjes zijn eerst heel even te zien.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["auto", "fiets", "boot", "trein", "bus", "vliegtuig", "tractor", "scooter"];
  var PAREN = 6, KOLOMMEN = 4;
  var kaarten, open, vast, zetten, gevonden, wacht, afgelopen, kijktijd, beginTijd;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.justifyContent = "center";
  var regel = document.createElement("p"); regel.className = "klad";
  vlak.appendChild(rooster); vlak.appendChild(regel);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuw() {
    var gekozen = schud(WOORDEN.slice()).slice(0, PAREN);
    var dek = [];
    gekozen.forEach(function (w, i) { dek.push({ woord: w, sleutel: i }); dek.push({ woord: w, sleutel: i }); });
    kaarten = schud(dek);
    open = []; vast = [];
    for (var i = 0; i < kaarten.length; i++) { open.push(false); vast.push(false); }
    zetten = 0; gevonden = 0; wacht = false; afgelopen = false; kijktijd = true; beginTijd = Date.now();
    for (var k = 0; k < kaarten.length; k++) open[k] = true;
    regel.textContent = "Kijk goed... de kaartjes verdwijnen zo.";
    teken();
    setTimeout(function () {
      kijktijd = false;
      for (var q = 0; q < kaarten.length; q++) if (!vast[q]) open[q] = false;
      regel.textContent = "Zoek nu de paren.";
      teken();
    }, 1600);
    Speelhal.bezig(0);
  }

  function teken() {
    rooster.innerHTML = "";
    var M = Math.max(56, Math.min(84, Math.floor((Math.min(window.innerWidth || 360, 520) - 30) / KOLOMMEN)));
    rooster.style.gridTemplateColumns = "repeat(" + KOLOMMEN + ", " + M + "px)";
    rooster.style.gap = "8px";
    kaarten.forEach(function (kaart, i) {
      var knop = document.createElement("button");
      knop.type = "button"; knop.className = "knopje";
      knop.style.cssText = "width:" + M + "px;height:" + M + "px;border-radius:12px;padding:2px;font-weight:700;font-size:.78rem;line-height:1.05;overflow-wrap:anywhere;";
      knop.style.background = vast[i] ? "#cdebd6" : (open[i] ? "#ffffff" : "#e8efff");
      knop.textContent = (vast[i] || open[i]) ? kaart.woord : "?";
      knop.style.color = (vast[i] || open[i]) ? "#1b1f2a" : "#8a93a6";
      knop.addEventListener("click", function () { draai(i); });
      rooster.appendChild(knop);
    });
  }

  function draai(i) {
    if (afgelopen || wacht || kijktijd || open[i] || vast[i]) return;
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
      if (gevonden === PAREN) { afgelopen = true; einde(true); }
      teken();
      return;
    }
    wacht = true;
    setTimeout(function () { open[a] = false; open[b] = false; wacht = false; teken(); }, 700);
  }

  function einde(win) {
    regel.textContent = "Klaar in " + zetten + " zetten!";
    Speelhal.klaar({ score: zetten, tijdMs: Date.now() - beginTijd, zetten: zetten, gewonnen: win, detail: zetten + " zetten" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
