// Memory in het donker: landen: Memory over landen die eerst even te zien zijn.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["Nederland", "België", "Duitsland", "Frankrijk", "Spanje", "Italië", "Griekenland", "Portugal", "Denemarken", "Zweden", "Noorwegen", "Finland", "Oostenrijk", "Zwitserland", "Polen", "Ierland"];
  var MODUS = "donker";              // normaal, donker, groot
  var PAREN = 6;
  var KOLOMMEN = MODUS === "groot" ? 5 : 4;
  var beginTijd = Date.now(), klokLoop = null;
  var kaarten, open, vast, zetten, gevonden, wacht, afgelopen, kijktijd;

  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.justifyContent = "center";
  var regel = document.createElement("p");
  regel.className = "klad";
  vlak.appendChild(rooster);
  vlak.appendChild(regel);

  function schud(lijst) {
    for (var i = lijst.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = lijst[i]; lijst[i] = lijst[j]; lijst[j] = t; }
    return lijst;
  }

  function nieuw() {
    var gekozen = schud(WOORDEN.slice()).slice(0, PAREN);
    var dek = []; 
    gekozen.forEach(function (w, i) { dek.push({ woord: w, sleutel: i }); dek.push({ woord: w, sleutel: i }); });
    kaarten = schud(dek);
    open = []; vast = [];
    for (var i = 0; i < kaarten.length; i++) { open.push(false); vast.push(false); }
    zetten = 0; gevonden = 0; wacht = false; afgelopen = false; kijktijd = false; beginTijd = Date.now();
    clearInterval(klokLoop);
    if (MODUS === "donker") {
      kijktijd = true;
      for (var k = 0; k < kaarten.length; k++) open[k] = true;
      regel.textContent = "Kijk goed... de kaartjes verdwijnen zo.";
      teken();
      setTimeout(function () {
        kijktijd = false;
        for (var q = 0; q < kaarten.length; q++) if (!vast[q]) open[q] = false;
        regel.textContent = "Zoek nu de paren.";
        teken();
      }, 1800);
    } else {
      regel.textContent = MODUS === "groot" ? "Vijf paren of meer: vind ze allemaal." : "Vind alle paren.";
      teken();
    }
    if (MODUS === "groot") {
      klokLoop = setInterval(function () {
        if (afgelopen) return;
        regel.textContent = "Gevonden " + gevonden + " van " + PAREN + " -- tijd " + Math.round((Date.now() - beginTijd) / 1000) + "s";
      }, 500);
    }
    Speelhal.bezig(0);
  }

  function teken() {
    rooster.innerHTML = "";
    var M = Math.max(52, Math.min(82, Math.floor((Math.min(window.innerWidth || 360, 560) - 30) / KOLOMMEN)));
    rooster.style.gridTemplateColumns = "repeat(" + KOLOMMEN + ", " + M + "px)";
    rooster.style.gap = "8px";
    kaarten.forEach(function (kaart, i) {
      var knop = document.createElement("button");
      knop.type = "button"; knop.className = "knopje";
      knop.style.cssText = "width:" + M + "px;height:" + M + "px;border-radius:12px;padding:2px;font-weight:700;font-size:" + (M > 70 ? "0.82rem" : "0.72rem") + ";line-height:1.05;overflow-wrap:anywhere;";
      if (vast[i]) knop.style.background = "#cdebd6";
      else if (open[i]) knop.style.background = "#ffffff";
      else knop.style.background = "#e8efff";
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
    setTimeout(function () {
      open[a] = false; open[b] = false;
      wacht = false;
      teken();
    }, 700);
  }

  function einde(win) {
    clearInterval(klokLoop);
    var ms = Date.now() - beginTijd;
    regel.textContent = "Klaar in " + zetten + " zetten!";
    Speelhal.klaar({ score: zetten, tijdMs: ms, zetten: zetten, gewonnen: win, detail: zetten + " zetten" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
