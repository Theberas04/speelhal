// Getallenraadsel: los de rekenslang stap voor stap op.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var stappen, invoer, klaar, zetten, meld;

  function bouw() {
    var begin = 2 + Math.floor(Math.random() * 8);
    var resultaten = [begin];
    var bewerkingen = [];
    var tekens = ["+", "-", "×"];
    for (var i = 0; i < 4; i++) {
      var teken = tekens[Math.floor(Math.random() * tekens.length)];
      var n = 1 + Math.floor(Math.random() * 9);
      var vorige = resultaten[resultaten.length - 1];
      var nieuw = teken === "+" ? vorige + n : teken === "-" ? vorige - n : vorige * n;
      bewerkingen.push({ teken: teken, n: n });
      resultaten.push(nieuw);
    }
    return { begin: begin, bewerkingen: bewerkingen, resultaten: resultaten };
  }

  function nieuw() {
    vlak.innerHTML = "";
    klaar = false; zetten = 0;
    stappen = bouw();
    invoer = [];
    var kader = document.createElement("div");
    kader.style.display = "grid";
    kader.style.gap = "10px";
    kader.style.maxWidth = "520px";
    for (var i = 0; i < stappen.bewerkingen.length; i++) {
      var b = stappen.bewerkingen[i];
      var vorige = i === 0 ? stappen.begin : "?";
      var rij = document.createElement("div");
      rij.style.display = "flex";
      rij.style.alignItems = "center";
      rij.style.gap = "10px";
      var vraag = document.createElement("span");
      vraag.textContent = (i === 0 ? stappen.begin : "(vorige)") + " " + b.teken + " " + b.n + " =";
      vraag.style.minWidth = "180px";
      var input = document.createElement("input");
      input.type = "text";
      input.inputMode = "numeric";
      input.style.cssText = "width:90px;padding:.3rem;border:1px solid #cbd5e1;border-radius:8px;font:inherit;text-align:center;";
      input.addEventListener("keydown", function (e) { if (e.key === "Enter") controleer(); });
      rij.appendChild(vraag);
      rij.appendChild(input);
      kader.appendChild(rij);
      invoer.push({ el: input, waar: stappen.resultaten[i + 1] });
    }
    vlak.appendChild(kader);

    var houder = document.createElement("div");
    houder.style.marginTop = "14px";
    var knop = document.createElement("button");
    knop.className = "knopje klein";
    knop.textContent = "Controleer";
    knop.addEventListener("click", controleer);
    houder.appendChild(knop);
    meld = document.createElement("p");
    meld.className = "klad";
    houder.appendChild(meld);
    vlak.appendChild(houder);
    Speelhal.bezig(0);
  }

  function controleer() {
    if (klaar) return;
    zetten++;
    var goed = 0;
    invoer.forEach(function (v) {
      if (Number(v.el.value) === v.waar) { goed++; v.el.style.borderColor = "#0f9d58"; }
      else v.el.style.borderColor = "#dc2626";
    });
    Speelhal.bezig(goed * 25);
    meld.textContent = goed + " van " + invoer.length + " stappen goed.";
    if (goed === invoer.length) {
      klaar = true;
      Speelhal.klaar({ score: goed * 25, zetten: zetten, gewonnen: true, detail: "rekenslang opgelost" });
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
