// Dierenraden: lees de aanwijzingen en typ welk dier bedoeld wordt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var DIEREN = [
    { naam: "olifant", hints: ["Het grootste landdier.", "Heeft een lange slurf.", "Woont in Afrika en Azië."] },
    { naam: "pinguin", hints: ["Een vogel die niet vliegt.", "Zwemt heel goed.", "Woont op het zuidelijk halfrond."] },
    { naam: "leeuw", hints: ["De koning van de savanne.", "Het mannetje heeft een manen.", "Jaagt in een groep."] },
    { naam: "kikker", hints: ["Heeft natte, gladde huid.", "Springt ver.", "Kwaakt in de vijver."] },
    { naam: "vlinder", hints: ["Begint als rups.", "Heeft bonte vleugels.", "Vliegt van bloem naar bloem."] },
    { naam: "dolfijn", hints: ["Een slim zoogdier in zee.", "Springt hoog boven water.", "Komt naar adem boven water."] },
    { naam: "giraffe", hints: ["Het hoogste dier.", "Heeft een lange nek.", "Eet bladeren uit hoge bomen."] },
    { naam: "bij", hints: ["Maakt honing.", "Woont in een korf.", "Heeft een angel."] }
  ];
  var ronde, score, klaar, begin;
  var kop = document.createElement("h2");
  kop.style.cssText = "margin:0 0 .3rem;font-size:1.05rem;";
  var hints = document.createElement("ul");
  hints.style.cssText = "text-align:left;margin:.3rem auto;max-width:300px;";
  var rij = document.createElement("div");
  rij.style.cssText = "display:flex;gap:6px;justify-content:center;margin-top:8px;";
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.placeholder = "Welk dier?";
  invoer.style.cssText = "font:inherit;padding:.45rem;border:1px solid #e6e8f0;border-radius:9px;width:170px;";
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Raad";
  rij.appendChild(invoer); rij.appendChild(knop);
  var meld = document.createElement("p");
  meld.className = "klaar-melding";
  vlak.appendChild(kop); vlak.appendChild(hints); vlak.appendChild(rij); vlak.appendChild(meld);

  function nieuw() { klaar = false; score = 0; ronde = 0; begin = Date.now(); startRonde(); }

  function startRonde() {
    if (ronde >= DIEREN.length) return einde();
    kop.textContent = "Dier " + (ronde + 1) + " van " + DIEREN.length + "  (score " + score + ")";
    hints.innerHTML = "";
    DIEREN[ronde].hints.forEach(function (h) { var li = document.createElement("li"); li.textContent = h; hints.appendChild(li); });
    invoer.value = ""; meld.textContent = "";
    Speelhal.bezig(score);
  }

  function raad() {
    if (klaar) return;
    var g = (invoer.value || "").toLowerCase().trim();
    if (g === DIEREN[ronde].naam) { score += 100; ronde++; meld.textContent = "Goed!"; setTimeout(startRonde, 400); }
    else { score = Math.max(0, score - 20); meld.textContent = "Nee, dat is het niet."; }
    Speelhal.bezig(score);
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: true, detail: "alle dieren geraden" });
    kop.textContent = "Klaar! Score " + score;
  }

  knop.addEventListener("click", raad);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") raad(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
