// Puzzel met de kaarsen: lees de puzzel en geef het juiste antwoord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PUZZELS = [{"v": "Een lange kaars brandt 8 uur, een korte 4 uur.\nZe worden samen aangestoken.\nNa hoeveel uur is de korte kaars op?", "antwoord": 4, "eenheid": "uur", "uitleg": "De korte kaars brandt 4 uur."}, {"v": "Een kaars brandt in 6 uur op.\nHij is al 2 uur aan het branden en wordt dan uitgeblazen.\nHoeveel uur kan hij daarna nog branden?", "antwoord": 4, "eenheid": "uur", "uitleg": "6 - 2 = 4 uur."}, {"v": "Vijf even dikke kaarsen branden elk 3 uur.\nHoe lang doet één zo'n kaars erover?", "antwoord": 3, "eenheid": "uur", "uitleg": "Elke kaars brandt 3 uur, of ze nu alleen of samen staan."}];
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