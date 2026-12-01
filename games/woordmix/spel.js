// Woordmix -- hussel de zin terug naar een bestaande zin.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ZINNEN = ["de hond blaft naar de postbode", "in de zomer zwemmen we in het meer",
    "morgen ga ik met de fiets naar school", "de bakker verkoopt vers brood en koeken",
    "op zondag eten we altijd een groot ontbijt", "de trein naar de stad is vandaag te laat",
    "mijn zus speelt piano in het schoolorkest", "in het bos wonen veel wilde dieren"];
  var TIJD = 60;
  var zin, woorden, over, keuze, score, klaar, tijd, klokLoop;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:600px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function schud(lijst) {
    var a = lijst.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function nieuw() {
    score = 0; klaar = false; tijd = TIJD;
    volgendeZin();
    clearInterval(klokLoop);
    klokLoop = setInterval(function () { tijd--; if (tijd <= 0) einde(); }, 1000);
  }

  function volgendeZin() {
    zin = ZINNEN[Math.floor(Math.random() * ZINNEN.length)];
    woorden = zin.split(" ");
    over = schud(woorden);
    keuze = [];
    klad.textContent = "Bouw de zin terug. Nog " + tijd + " seconden.";
    teken();
  }

  function kies(i) {
    if (klaar) return;
    keuze.push(over[i]);
    over.splice(i, 1);
    if (!over.length) {
      if (keuze.join(" ") === zin) {
        score += 10;
        Speelhal.bezig(score);
        volgendeZin();
        return;
      }
      klad.textContent = "Dat is nog niet de juiste zin. Probeer opnieuw.";
      over = schud(woorden);
      keuze = [];
    }
    teken();
  }

  function einde() {
    klaar = true;
    clearInterval(klokLoop);
    klad.textContent = "Tijd! Score " + score + ".";
    Speelhal.klaar({ score: score, tijdMs: TIJD * 1000, gewonnen: score > 0, detail: score + " punten" });
    teken();
  }

  function teken() {
    scherm.innerHTML = "";
    var gekozen = document.createElement("div");
    gekozen.style.cssText = "min-height:2rem;font:600 1.05rem system-ui;color:#0f9d58;text-align:center";
    gekozen.textContent = keuze.join(" ");
    scherm.appendChild(gekozen);
    var bak = document.createElement("div");
    bak.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;justify-content:center";
    over.forEach(function (w, i) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje klein";
      knop.textContent = w;
      (function (idx) { knop.addEventListener("click", function () { kies(idx); }); })(i);
      bak.appendChild(knop);
    });
    scherm.appendChild(bak);
    var wis = document.createElement("button");
    wis.type = "button";
    wis.className = "knopje klein";
    wis.textContent = "Wissen";
    wis.addEventListener("click", function () { if (!klaar) { over = schud(woorden); keuze = []; teken(); } });
    scherm.appendChild(wis);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
