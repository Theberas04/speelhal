// Puzzel met de lift: lees de puzzel en geef het juiste antwoord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PUZZELS = [{"v": "De lift vertrekt leeg.\nOp verdieping 1 stappen 4 mensen in.\nOp verdieping 2 stappen 2 uit en 5 in.\nOp verdieping 3 stappen 3 uit.\nHoeveel mensen zitten er dan nog in?", "antwoord": 4, "eenheid": "mensen", "uitleg": "4 - 2 + 5 - 3 = 4."}, {"v": "Een lift mag 8 mensen dragen.\nEr staan 20 mensen te wachten.\nHoeveel ritten zijn er minstens nodig?", "antwoord": 3, "eenheid": "ritten", "uitleg": "20 gedeeld door 8 is afgerond 3 ritten."}, {"v": "Er zitten 6 mensen in de lift.\nEr stappen 3 uit en 2 in, daarna nog eens 4 in.\nHoeveel mensen zitten er dan in?", "antwoord": 9, "eenheid": "mensen", "uitleg": "6 - 3 + 2 + 4 = 9."}];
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