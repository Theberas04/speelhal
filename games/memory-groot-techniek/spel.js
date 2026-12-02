// Memory over techniek: zoek de twee kaartjes met hetzelfde woord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["motor", "lamp", "radio", "robot", "laser", "batterij", "schroef", "tandwiel", "boormachine", "antenne", "processor", "schakelaar"];
  var PAREN = 8;
  var DONKER = false;
  var kaarten, open, gevonden, zetten, klaar, wacht, vorige, klokId, startTijd;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(4, minmax(0, 1fr))";
  rooster.style.gap = "8px";
  rooster.style.width = "100%";
  rooster.style.maxWidth = "560px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Klik twee kaartjes met hetzelfde woord.";
  vlak.appendChild(klad);

  function nieuw() {
    if (klokId) { clearInterval(klokId); klokId = null; }
    var woorden = WOORDEN.slice().sort(function () { return Math.random() - 0.5; }).slice(0, PAREN);
    kaarten = [];
    woorden.forEach(function (w) { kaarten.push(w); kaarten.push(w); });
    kaarten.sort(function () { return Math.random() - 0.5; });
    open = kaarten.map(function () { return DONKER; });
    gevonden = kaarten.map(function () { return false; });
    zetten = 0; klaar = false; wacht = false; vorige = -1; startTijd = Date.now();
    klad.textContent = "Klik twee kaartjes met hetzelfde woord.";
    Speelhal.bezig(0);
    teken();
    if (DONKER) {
      setTimeout(function () {
        if (klaar) return;
        open = open.map(function () { return false; });
        teken();
      }, 1600);
    }
    klokId = setInterval(function () {
      if (!klaar) klad.textContent = "Zetten: " + zetten + "   Tijd: " + window.SpeelhalTijd(Date.now() - startTijd);
    }, 400);
  }

  function klik(i) {
    if (klaar || wacht || gevonden[i] || open[i]) return;
    open[i] = true;
    teken();
    if (vorige < 0) { vorige = i; return; }
    zetten++;
    Speelhal.bezig(zetten);
    if (kaarten[vorige] === kaarten[i]) {
      gevonden[vorige] = true; gevonden[i] = true; vorige = -1;
      teken();
      if (gevonden.every(Boolean)) {
        klaar = true;
        Speelhal.klaar({ score: zetten, tijdMs: Date.now() - startTijd, zetten: zetten,
          gewonnen: true, detail: "alle paren gevonden in " + zetten + " zetten" });
      }
    } else {
      wacht = true;
      var vorig = vorige; vorige = -1;
      setTimeout(function () {
        open[vorig] = false; open[i] = false; wacht = false; teken();
      }, 750);
    }
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < kaarten.length; i++) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje";
      var zicht = open[i] || gevonden[i];
      knop.style.cssText = "min-height:52px;font-weight:700;font-size:.95rem;padding:.3rem;" +
        (zicht ? "background:" + (gevonden[i] ? "#dcf5e6" : "#eef1f9") + ";color:#1b1f2a;" : "background:#2563eb;color:#2563eb;");
      knop.textContent = zicht ? kaarten[i] : "?";
      (function (index) {
        knop.addEventListener("click", function () { klik(index); });
      })(i);
      rooster.appendChild(knop);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
