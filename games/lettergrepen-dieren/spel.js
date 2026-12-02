// Lettergrepen: dieren: Zet de lettergrepen van dieren in de juiste volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [{"w": "olifant", "d": ["oli", "fant"]}, {"w": "giraffe", "d": ["gi", "raf", "fe"]}, {"w": "krokodil", "d": ["kro", "ko", "dil"]}, {"w": "vlinder", "d": ["vlin", "der"]}, {"w": "konijn", "d": ["ko", "nijn"]}, {"w": "eekhoorn", "d": ["eek", "hoorn"]}, {"w": "schildpad", "d": ["schild", "pad"]}, {"w": "dolfijn", "d": ["dol", "fijn"]}, {"w": "kangoeroe", "d": ["kan", "goe", "roe"]}, {"w": "flamingo", "d": ["fla", "min", "go"]}, {"w": "papegaai", "d": ["pa", "pe", "gaai"]}, {"w": "eekhoorn", "d": ["eek", "hoorn"]}, {"w": "nijlpaard", "d": ["nijl", "paard"]}, {"w": "waterlelie", "d": ["wa", "ter", "le", "lie"]}];            // [{w:"olifant", d:["oli","fant"]}, ...]
  var AANTAL = 8;
  var reeks, index, gebouwd, score, klaar, beginTijd, klokLoop;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:600px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p"); klad.className = "klad";
  vlak.appendChild(klad);
  var bouw = document.createElement("div");
  bouw.style.cssText = "font:700 1.6rem system-ui;text-transform:lowercase;min-height:2.2rem;text-align:center";
  vlak.appendChild(bouw);
  var knoppen = document.createElement("div");
  knoppen.style.cssText = "display:flex;gap:10px;flex-wrap:wrap;justify-content:center";
  vlak.appendChild(knoppen);

  function schud(lijst) {
    for (var i = lijst.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = lijst[i]; lijst[i] = lijst[j]; lijst[j] = t; }
    return lijst;
  }

  function nieuw() {
    reeks = schud(WOORDEN.slice()).slice(0, AANTAL);
    index = 0; score = 0; klaar = false; beginTijd = Date.now();
    Speelhal.bezig(0);
    volgend();
    clearInterval(klokLoop);
    klokLoop = setInterval(function () {
      if (klaar) return;
      klad.textContent = "Woord " + (index + 1) + " van " + AANTAL + " -- tijd " + Math.round((Date.now() - beginTijd) / 1000) + "s";
    }, 400);
  }

  function volgend() {
    if (index >= reeks.length) return einde();
    gebouwd = [];
    teken();
  }

  function kies(d) {
    if (klaar) return;
    var doel = reeks[index].w;
    var proef = gebouwd.concat([d]).join("");
    if (doel.indexOf(proef) !== 0) return;   // deze lettergreep past hier niet
    gebouwd.push(d);
    var samen = gebouwd.join("");
    if (samen === doel) {
      score++; index++;
      Speelhal.bezig(score);
      if (index >= reeks.length) { einde(); return; }
      volgend();
    } else {
      teken();
    }
  }

  function wissen() { if (!klaar) { gebouwd = []; teken(); } }

  function einde() {
    klaar = true; clearInterval(klokLoop);
    var ms = Date.now() - beginTijd, sec = Math.round(ms / 1000);
    knoppen.innerHTML = "";
    bouw.textContent = "";
    klad.textContent = "Klaar in " + sec + " seconden!";
    Speelhal.klaar({ score: sec, tijdMs: ms, zetten: AANTAL, gewonnen: true, detail: sec + " seconden" });
  }

  function teken() {
    knoppen.innerHTML = "";
    bouw.textContent = gebouwd.join(" ");
    var rest = reeks[index].d.slice();
    gebouwd.forEach(function (g) { var i = rest.indexOf(g); if (i >= 0) rest.splice(i, 1); });
    schud(rest.concat()).forEach(function (d) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje"; b.style.minHeight = "56px"; b.style.fontSize = "1.2rem";
      b.textContent = d;
      b.addEventListener("click", function () { kies(d); });
      knoppen.appendChild(b);
    });
    var w = document.createElement("button");
    w.type = "button"; w.className = "knopje klein"; w.textContent = "wissen";
    w.addEventListener("click", wissen);
    knoppen.appendChild(w);
    klad.textContent = "Woord " + (index + 1) + " van " + AANTAL + " -- tijd " + Math.round((Date.now() - beginTijd) / 1000) + "s";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
