// Rijmwoorden: kleuren en vormen. Koppel woorden die op elkaar rijmen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PAREN = [["rood", "brood"], ["geel", "keel"], ["groen", "toen"], ["blauw", "kauw"], ["grijs", "prijs"], ["paars", "kaars"], ["zwart", "hart"], ["bruin", "tuin"]];                // [["kat","mat"],...]
  var score, tijd, klaar, tegels, gekozen, gevonden, klokLoop, bezig;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:600px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p"); klad.className = "klad";
  vlak.appendChild(klad);
  var bord = document.createElement("div");
  bord.style.cssText = "display:grid;grid-template-columns:repeat(4, minmax(0, 1fr));gap:10px;width:100%;max-width:520px";
  vlak.appendChild(bord);

  function schud(lijst) {
    for (var i = lijst.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = lijst[i]; lijst[i] = lijst[j]; lijst[j] = t; }
    return lijst;
  }

  function nieuw() {
    score = 0; tijd = 60; klaar = false; gekozen = []; gevonden = 0; bezig = false;
    var gekozenParen = schud(PAREN.slice()).slice(0, 4);
    tegels = [];
    gekozenParen.forEach(function (p, i) { tegels.push({ woord: p[0], paar: i }); tegels.push({ woord: p[1], paar: i }); });
    schud(tegels);
    Speelhal.bezig(0);
    teken();
    clearInterval(klokLoop);
    klokLoop = setInterval(function () {
      tijd--; klad.textContent = "Nog " + tijd + " seconden -- score " + score;
      if (tijd <= 0) einde();
    }, 1000);
  }

  function klik(i) {
    if (klaar || bezig || gekozen.indexOf(i) >= 0) return;
    if (gekozen.length === 1) {
      var a = gekozen[0], b = i;
      gekozen.push(i);
      teken();
      if (tegels[a].paar === tegels[b].paar) {
        score += 10; gevonden++;
        Speelhal.bezig(score);
        tegels[a].vast = true; tegels[b].vast = true;
        gekozen = [];
        if (gevonden === 4) { score += 20; nieuw(); return; }
        teken();
      } else {
        score = Math.max(0, score - 2); Speelhal.bezig(score);
        bezig = true;
        klad.textContent = "Die rijmen niet. Score " + score;
        setTimeout(function () { gekozen = []; bezig = false; teken(); }, 650);
      }
    } else {
      gekozen = [i];
      teken();
    }
  }

  function einde() {
    klaar = true; clearInterval(klokLoop);
    klad.textContent = "Tijd! Score " + score + ".";
    Speelhal.klaar({ score: score, tijdMs: 60000, zetten: gevonden, gewonnen: score > 0, detail: score + " punten" });
  }

  function teken() {
    bord.innerHTML = "";
    tegels.forEach(function (t, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje"; b.style.minHeight = "64px"; b.style.fontSize = "1.1rem"; b.style.fontWeight = "700";
      if (t.vast) { b.style.background = "#cdebd6"; }
      else if (gekozen.indexOf(i) >= 0) { b.style.background = "#c7d7ff"; }
      b.textContent = t.woord;
      b.addEventListener("click", function () { klik(i); });
      bord.appendChild(b);
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
