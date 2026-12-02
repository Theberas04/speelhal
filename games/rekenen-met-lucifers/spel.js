// Rekenen met lucifers: lees de puzzel en geef het juiste antwoord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PUZZELS = [{"v": "De som 8 + 3 = 5 klopt niet. Je verplaatst één lucifer.\nWat moet er veranderen?", "opties": ["+ wordt -", "+ wordt x", "8 wordt 9", "5 wordt 3"], "juist": 0, "uitleg": "8 - 3 = 5 klopt wel."}, {"v": "De som 4 + 4 = 9 klopt niet.\nWelke verandering met één lucifer maakt de som goed?", "opties": ["+ wordt -", "4 wordt 5", "9 wordt 8", "4 wordt 3"], "juist": 1, "uitleg": "5 + 4 = 9 klopt."}, {"v": "De som 7 - 2 = 4 klopt niet.\nWat verandert er?", "opties": ["- wordt +", "7 wordt 6", "4 wordt 5", "7 wordt 8"], "juist": 1, "uitleg": "6 - 2 = 4 klopt."}, {"v": "De som 2 + 6 = 9 klopt niet.\nWelke lucifer verhuist?", "opties": ["+ wordt -", "2 wordt 3", "6 wordt 7", "6 wordt 4"], "juist": 1, "uitleg": "3 + 6 = 9 klopt."}, {"v": "De som 9 - 4 = 6 klopt niet.\nWat verandert er?", "opties": ["6 wordt 5", "- wordt +", "9 wordt 8", "4 wordt 5"], "juist": 0, "uitleg": "9 - 4 = 5 klopt."}];
  var puz, pogingen, klaar, beginTijd;
  var sch = document.createElement("div");
  sch.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px";
  vlak.appendChild(sch);
  var meld = document.createElement("p"); meld.className = "klad";
  vlak.appendChild(meld);

  function nieuw() {
    puz = PUZZELS[Math.floor(Math.random() * PUZZELS.length)];
    pogingen = 0; klaar = false; beginTijd = Date.now();
    sch.innerHTML = "";
    var vr = document.createElement("div");
    vr.textContent = puz.v;
    vr.style.cssText = "font-size:1.05rem;white-space:pre-line";
    sch.appendChild(vr);
    if (puz.opties) {
      puz.opties.forEach(function (opt, i) {
        var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein";
        b.textContent = opt;
        b.addEventListener("click", function () { kies(i); });
        sch.appendChild(b);
      });
    } else {
      var rij = document.createElement("div");
      rij.style.cssText = "display:flex;gap:8px;align-items:center";
      var inp = document.createElement("input");
      inp.type = "number";
      inp.style.cssText = "width:120px;padding:.4rem;border:1px solid #c7d7ff;border-radius:8px;font-size:1rem";
      var b2 = document.createElement("button"); b2.type = "button"; b2.className = "knopje klein"; b2.textContent = "Controleer";
      b2.addEventListener("click", function () { kies(getal(inp)); });
      inp.addEventListener("keydown", function (e) { if (e.key === "Enter") kies(getal(inp)); });
      rij.appendChild(inp); rij.appendChild(b2);
      sch.appendChild(rij);
      if (puz.eenheid) { var eh = document.createElement("span"); eh.textContent = puz.eenheid; eh.style.color = "#6b7280"; rij.appendChild(eh); }
    }
    meld.textContent = "Antwoord goed en het potje is klaar.";
    Speelhal.bezig(0);
  }
  function getal(inp) { var v = parseInt(inp.value, 10); return isNaN(v) ? null : v; }

  function kies(i) {
    if (klaar) return;
    pogingen++;
    Speelhal.bezig(pogingen);
    var goed;
    if (puz.opties) goed = i === puz.juist;
    else goed = i !== null && i === puz.antwoord;
    if (goed) {
      klaar = true;
      meld.textContent = "Goed! " + puz.uitleg;
      Speelhal.klaar({ score: Math.max(10, 100 - pogingen * 10), tijdMs: Date.now() - beginTijd, zetten: pogingen, gewonnen: true, detail: pogingen + " pogingen" });
    } else {
      meld.textContent = "Nee, probeer nog eens. (pogingen: " + pogingen + ")";
    }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();