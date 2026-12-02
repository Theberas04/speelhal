// Getallenpiramide: elke steen is de som van de twee stenen eronder.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RIJEN = 4;
  var waarden, open, invoer, klaar, zetten, meld;

  function nieuw() {
    vlak.innerHTML = "";
    klaar = false; zetten = 0;
    // onderste rij
    var onder = [];
    for (var i = 0; i < RIJEN; i++) onder.push(1 + Math.floor(Math.random() * 9));
    // piramide opbouwen: rij 0 is de top
    waarden = [onder];
    for (var r = RIJEN - 1; r > 0; r--) {
      var vorige = waarden[waarden.length - 1], nieuw = [];
      for (var k = 0; k < vorige.length - 1; k++) nieuw.push(vorige[k] + vorige[k + 1]);
      waarden.push(nieuw);
    }
    waarden.reverse(); // nu van top naar bodem
    // kies verborgen stenen (niet de onderste rij, hooguit 4)
    open = waarden.map(function (rij) { return rij.map(function () { return true; }); });
    var kandidaten = [];
    for (var rr = 0; rr < RIJEN - 1; rr++) for (var cc = 0; cc < waarden[rr].length; cc++) kandidaten.push([rr, cc]);
    for (var n = kandidaten.length - 1; n > 0; n--) {
      var j = Math.floor(Math.random() * (n + 1)), t = kandidaten[n]; kandidaten[n] = kandidaten[j]; kandidaten[j] = t;
    }
    var verbergen = Math.min(4, kandidaten.length);
    for (var v = 0; v < verbergen; v++) open[kandidaten[v][0]][kandidaten[v][1]] = false;
    teken();
    Speelhal.bezig(0);
  }

  function teken() {
    invoer = [];
    var kader = document.createElement("div");
    kader.style.display = "grid";
    kader.style.gap = "8px";
    kader.style.justifyItems = "center";
    waarden.forEach(function (rij, r) {
      var lijn = document.createElement("div");
      lijn.style.display = "flex";
      lijn.style.gap = "8px";
      rij.forEach(function (val, c) {
        var vak;
        if (open[r][c]) {
          vak = document.createElement("span");
          vak.textContent = val;
          vak.style.cssText = "width:54px;height:44px;display:grid;place-items:center;font-weight:700;" +
            "background:#dbeafe;border-radius:8px;";
        } else {
          vak = document.createElement("input");
          vak.type = "text";
          vak.inputMode = "numeric";
          vak.style.cssText = "width:54px;height:44px;text-align:center;font:inherit;font-weight:700;" +
            "border:2px solid #f59e0b;border-radius:8px;";
          vak.addEventListener("keydown", function (e) { if (e.key === "Enter") controleer(); });
          invoer.push({ el: vak, waar: val });
        }
        lijn.appendChild(vak);
      });
      kader.appendChild(lijn);
    });
    vlak.appendChild(kader);

    var knop = document.createElement("button");
    knop.className = "knopje klein";
    knop.textContent = "Controleer";
    knop.addEventListener("click", controleer);
    var houder = document.createElement("div");
    houder.style.marginTop = "14px";
    houder.appendChild(knop);
    meld = document.createElement("p");
    meld.className = "klad";
    houder.appendChild(meld);
    vlak.appendChild(houder);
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
    meld.textContent = goed + " van " + invoer.length + " stenen goed.";
    if (goed === invoer.length) {
      klaar = true;
      Speelhal.klaar({ score: goed * 25, zetten: zetten, gewonnen: true, detail: "piramide klopt" });
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
