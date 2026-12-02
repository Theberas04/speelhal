// Woordgrafiek: vul de vakjes met de woorden die bij de omschrijving passen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");

  var WOORDEN = [
    { woord: "KAT", hint: "huisdier dat miauwt", lengte: 3 },
    { woord: "MAAN", hint: "schijnt 's nachts aan de hemel", lengte: 4 },
    { woord: "TULP", hint: "bekende Hollandse bloem", lengte: 4 },
    { woord: "WATER", hint: "vloeistof die je drinkt", lengte: 5 },
    { woord: "KOEKEN", hint: "lekkers bij de thee", lengte: 6 }
  ];
  var invoer, klaar, zetten, meld;

  function nieuw() {
    vlak.innerHTML = "";
    klaar = false; zetten = 0;
    invoer = [];
    var kader = document.createElement("div");
    kader.style.display = "grid";
    kader.style.gap = "12px";
    WOORDEN.forEach(function (w) {
      var rij = document.createElement("div");
      rij.style.display = "flex";
      rij.style.alignItems = "center";
      rij.style.gap = "12px";
      var hint = document.createElement("span");
      hint.textContent = w.hint;
      hint.style.minWidth = "260px";
      hint.style.color = "#6b7280";
      rij.appendChild(hint);
      var vak = document.createElement("div");
      vak.style.display = "flex";
      vak.style.gap = "4px";
      for (var i = 0; i < w.lengte; i++) {
        var cel = document.createElement("div");
        cel.style.cssText = "width:34px;height:40px;border:1px solid #cbd5e1;border-radius:6px;" +
          "display:grid;place-items:center;font-weight:700;background:#fff;text-transform:uppercase;";
        vak.appendChild(cel);
      }
      var input = document.createElement("input");
      input.maxLength = w.lengte;
      input.style.cssText = "width:" + (w.lengte * 38) + "px;padding:.3rem;border:1px solid #cbd5e1;border-radius:8px;font:inherit;";
      input.addEventListener("input", function () {
        var v = input.value.toUpperCase().replace(/[^A-Z]/g, "");
        input.value = v;
        for (var i2 = 0; i2 < w.lengte; i2++) vak.children[i2].textContent = v[i2] || "";
      });
      input.addEventListener("keydown", function (e) { if (e.key === "Enter") controleer(); });
      rij.appendChild(input);
      rij.appendChild(vak);
      kader.appendChild(rij);
      invoer.push({ input: input, woord: w.woord, vak: vak });
    });
    vlak.appendChild(kader);

    var knop = document.createElement("button");
    knop.className = "knopje klein";
    knop.textContent = "Controleer";
    knop.addEventListener("click", controleer);
    var rij2 = document.createElement("div");
    rij2.style.marginTop = "14px";
    rij2.appendChild(knop);
    meld = document.createElement("p");
    meld.className = "klad";
    rij2.appendChild(meld);
    vlak.appendChild(rij2);
    Speelhal.bezig(0);
  }

  function controleer() {
    if (klaar) return;
    zetten++;
    var goed = 0;
    invoer.forEach(function (v) {
      if (v.input.value.toUpperCase() === v.woord) { goed++; v.vak.style.borderColor = "#0f9d58"; }
      else v.vak.style.borderColor = "#dc2626";
    });
    Speelhal.bezig(goed * 20);
    meld.textContent = goed + " van " + invoer.length + " woorden goed.";
    if (goed === invoer.length) {
      klaar = true;
      Speelhal.klaar({ score: goed * 20, zetten: zetten, gewonnen: true, detail: "alle woorden gevonden" });
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
