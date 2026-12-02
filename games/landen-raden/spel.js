// Landen raden: lees de aanwijzingen en typ de naam van het land.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var LANDEN = [
    { naam: "frankrijk", hints: ["De hoofdstad is Parijs.", "Beroemd om de Eiffeltoren.", "Ligt in West-Europa."] },
    { naam: "japan", hints: ["Bestaat uit eilanden in Azië.", "De hoofdstad is Tokio.", "Beroemd om sushi en kersenbloesem."] },
    { naam: "brazilie", hints: ["Het grootste land van Zuid-Amerika.", "Er stroomt de Amazone.", "Beroemd om carnaval en voetbal."] },
    { naam: "egypte", hints: ["Ligt in Noord-Afrika.", "De Nijl stroomt erdoor.", "Beroemd om piramides."] },
    { naam: "australie", hints: ["Een eigen continent.", "De hoofdstad is Canberra.", "Kangoeroes leven er."] },
    { naam: "italie", hints: ["Ligt aan de Middellandse Zee.", "De hoofdstad is Rome.", "Beroemd om pasta en pizza."] },
    { naam: "noorwegen", hints: ["Ligt in Noord-Europa.", "Beroemd om fjorden.", "De hoofdstad is Oslo."] },
    { naam: "canada", hints: ["Ligt in Noord-Amerika.", "Beroemd om esdoorns en sneeuw.", "De hoofdstad is Ottawa."] }
  ];
  var ronde, score, klaar, begin;
  var kop = document.createElement("h2");
  kop.style.cssText = "margin:0 0 .3rem;font-size:1.05rem;";
  var hints = document.createElement("ul");
  hints.style.cssText = "text-align:left;margin:.3rem auto;max-width:300px;";
  var rij = document.createElement("div");
  rij.style.cssText = "display:flex;gap:6px;justify-content:center;margin-top:8px;";
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.placeholder = "Naam van het land";
  invoer.style.cssText = "font:inherit;padding:.45rem;border:1px solid #e6e8f0;border-radius:9px;width:170px;";
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Raad";
  rij.appendChild(invoer); rij.appendChild(knop);
  var meld = document.createElement("p");
  meld.className = "klaar-melding";
  vlak.appendChild(kop); vlak.appendChild(hints); vlak.appendChild(rij); vlak.appendChild(meld);

  function nieuw() {
    klaar = false; score = 0; ronde = 0; begin = Date.now();
    startRonde();
  }

  function startRonde() {
    if (ronde >= LANDEN.length) return einde();
    kop.textContent = "Land " + (ronde + 1) + " van " + LANDEN.length + "  (score " + score + ")";
    hints.innerHTML = "";
    LANDEN[ronde].hints.forEach(function (h) {
      var li = document.createElement("li"); li.textContent = h; hints.appendChild(li);
    });
    invoer.value = ""; meld.textContent = "";
    Speelhal.bezig(score);
  }

  function raad() {
    if (klaar) return;
    var g = (invoer.value || "").toLowerCase().trim();
    if (g === LANDEN[ronde].naam || g === LANDEN[ronde].naam.replace(/i/g, "ië").replace("ëë", "ë") ) {
      score += 100; ronde++; meld.textContent = "Goed!"; setTimeout(startRonde, 400);
    } else {
      score = Math.max(0, score - 20); meld.textContent = "Nee, dat is het niet.";
    }
    Speelhal.bezig(score);
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: true, detail: "alle landen geraden" });
    kop.textContent = "Klaar! Score " + score;
  }

  knop.addEventListener("click", raad);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") raad(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
