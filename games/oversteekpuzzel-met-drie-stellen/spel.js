// // Oversteekpuzzel met drie stellen: Drie stellen over de rivier.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var personen, kant, boot, gekozen, afgelopen, startTijd, zetten;

  var houder = document.createElement("div");
  houder.style.cssText = "display:flex;flex-direction:column;align-items:center;gap:8px;";
  vlak.appendChild(houder);
  var bestuur = document.createElement("div");
  bestuur.style.cssText = "margin-top:10px;text-align:center;";
  vlak.appendChild(bestuur);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Zet één of twee personen in de boot en vaar over. Geen vrouw bij een andere man zonder haar man erbij.";
  vlak.appendChild(klad);
  var meld = document.createElement("p");
  meld.className = "klaar-melding";
  vlak.appendChild(meld);

  function maakPersonen() {
    personen = [];
    var namen = ["Jan", "Marie", "Piet", "An", "Willem", "Truus"];
    for (var i = 0; i < 6; i++) personen.push({ naam: namen[i], geslacht: i % 2 === 0 ? "m" : "v", partner: i % 2 === 0 ? i + 1 : i - 1 });
  }

  function bank(side) {
    var wrap = document.createElement("div");
    wrap.style.cssText = "display:flex;gap:8px;min-height:70px;padding:8px;border-radius:10px;background:" + (side === 0 ? "#fef3c7" : "#dcfce7") + ";min-width:280px;justify-content:center;align-items:center;flex-wrap:wrap;";
    var leden = personen.map(function (p, i) { return i; }).filter(function (i) { return kant[i] === side; });
    if (!leden.length) wrap.textContent = "leeg";
    leden.forEach(function (i) {
      var p = personen[i];
      var kn = document.createElement("button");
      kn.type = "button"; kn.style.cssText = "min-width:56px;min-height:52px;border-radius:10px;border:2px solid " + (gekozen.indexOf(i) >= 0 ? "#2563eb" : "#cbd5e1") + ";font-weight:700;background:#fff;cursor:pointer;";
      kn.textContent = p.naam;
      if (gekozen.indexOf(i) >= 0) kn.style.background = "#dbeafe";
      kn.addEventListener("click", function () { kies(i, side); });
      wrap.appendChild(kn);
    });
    return wrap;
  }

  function teken() {
    houder.innerHTML = "";
    var lbl0 = document.createElement("div"); lbl0.style.cssText = "font-weight:700;"; lbl0.textContent = "Deze oever"; houder.appendChild(lbl0);
    houder.appendChild(bank(0));
    var bootDiv = document.createElement("div");
    bootDiv.style.cssText = "font-size:.85rem;color:#6b7280;";
    bootDiv.textContent = "Boot is aan de " + (boot === 0 ? "linker" : "rechter") + " oever.";
    houder.appendChild(bootDiv);
    houder.appendChild(bank(1));
    var lbl1 = document.createElement("div"); lbl1.style.cssText = "font-weight:700;"; lbl1.textContent = "Overkant"; houder.appendChild(lbl1);
    bestuur.innerHTML = "";
    var vaar = document.createElement("button");
    vaar.type = "button"; vaar.className = "knopje klein";
    vaar.style.cssText = "min-height:44px;padding:.5rem 1rem;";
    vaar.textContent = "Vaar over (" + gekozen.length + " in de boot)";
    vaar.addEventListener("click", vaarOver);
    bestuur.appendChild(vaar);
  }

  function kies(i, side) {
    if (afgelopen) return;
    if (kant[i] !== boot) return; // alleen vanaf de kant waar de boot ligt
    var pos = gekozen.indexOf(i);
    if (pos >= 0) gekozen.splice(pos, 1);
    else if (gekozen.length < 2) gekozen.push(i);
    teken();
  }

  function geldig() {
    for (var side = 0; side < 2; side++) {
      for (var i = 0; i < 6; i++) {
        if (personen[i].geslacht !== "v" || kant[i] !== side) continue;
        var h = personen[i].partner;
        var heeftEigen = kant[h] === side;
        if (heeftEigen) continue;
        for (var m = 0; m < 6; m++) if (personen[m].geslacht === "m" && m !== h && kant[m] === side) return false;
      }
    }
    return true;
  }

  function vaarOver() {
    if (afgelopen) return;
    if (gekozen.length < 1) { meld.textContent = "Er moet iemand in de boot."; return; }
    meld.textContent = "";
    var nieuwe = kant.slice();
    gekozen.forEach(function (i) { nieuwe[i] = 1 - boot; });
    var oudeKant = kant.slice();
    kant = nieuwe; boot = 1 - boot; zetten++;
    if (!geldig()) { kant = oudeKant; boot = 1 - boot; zetten--; meld.textContent = "Dat mag niet: een vrouw zonder haar man bij een andere man."; teken(); return; }
    gekozen = [];
    Speelhal.bezig(zetten);
    teken();
    if (kant.every(function (k) { return k === 1; })) {
      afgelopen = true;
      meld.textContent = "Iedereen is over!";
      Speelhal.klaar({ score: Math.max(0, 400 - zetten * 10), tijdMs: Date.now() - startTijd, zetten: zetten, gewonnen: true, detail: "in " + zetten + " overtochten" });
    }
  }

  function nieuw() {
    maakPersonen();
    afgelopen = false; startTijd = Date.now(); zetten = 0; meld.textContent = "";
    kant = personen.map(function () { return 0; });
    boot = 0; gekozen = [];
    Speelhal.bezig(0); teken();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
