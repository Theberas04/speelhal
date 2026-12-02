// Vlaggen herkennen: kies bij elke vlag het juiste land.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VLAGGEN = [
    { land: "Nederland", soort: "h", kleuren: ["#ae1c28", "#ffffff", "#21468b"] },
    { land: "Duitsland", soort: "h", kleuren: ["#111111", "#dd0000", "#ffce00"] },
    { land: "Frankrijk", soort: "v", kleuren: ["#0055a4", "#ffffff", "#ef4135"] },
    { land: "Belgi\u00eb", soort: "v", kleuren: ["#111111", "#fae042", "#ed2939"] },
    { land: "Itali\u00eb", soort: "v", kleuren: ["#008c45", "#ffffff", "#cd212a"] },
    { land: "Oostenrijk", soort: "h", kleuren: ["#ed2939", "#ffffff", "#ed2939"] },
    { land: "Polen", soort: "h", kleuren: ["#ffffff", "#dc143c"] },
    { land: "Ierland", soort: "v", kleuren: ["#169b62", "#ffffff", "#ff883e"] }
  ];
  var RONDES = 6, ronde = 0, goed = 0, klaar = false, doel = null;
  var kop = document.createElement("p"); kop.className = "vraag";
  var doek = document.createElement("div");
  doek.style.cssText = "width:180px;height:120px;margin:0 auto;border:1px solid #cbd2e0;border-radius:6px;overflow:hidden;display:flex;";
  var box = document.createElement("div"); box.className = "grid";
  box.style.gridTemplateColumns = "repeat(2, minmax(110px, 180px))"; box.style.gap = "10px"; box.style.justifyContent = "center";
  vlak.appendChild(kop); vlak.appendChild(doek); vlak.appendChild(box);

  function tekenVlag(v) {
    doek.innerHTML = ""; doek.style.flexDirection = v.soort === "v" ? "row" : "column";
    v.kleuren.forEach(function (k) {
      var b = document.createElement("div");
      b.style.cssText = "flex:1;background:" + k + ";";
      doek.appendChild(b);
    });
  }
  function nieuw() { ronde = 0; goed = 0; klaar = false; volgende(); }
  function volgende() {
    if (ronde >= RONDES) return einde();
    doel = VLAGGEN[Math.floor(Math.random() * VLAGGEN.length)];
    tekenVlag(doel);
    kop.textContent = "Bij welk land hoort deze vlag?";
    var opties = [doel.land];
    VLAGGEN.forEach(function (v) { if (opties.length < 4 && v.land !== doel.land && Math.random() < 0.7 && opties.indexOf(v.land) < 0) opties.push(v.land); });
    while (opties.length < 4) { var v2 = VLAGGEN[Math.floor(Math.random() * VLAGGEN.length)].land; if (opties.indexOf(v2) < 0) opties.push(v2); }
    opties.sort(function () { return Math.random() - 0.5; });
    box.innerHTML = "";
    opties.forEach(function (land) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.padding = "16px"; b.style.fontSize = "1.05rem"; b.textContent = land;
      b.addEventListener("click", function () {
        if (klaar) return;
        if (land === doel.land) goed++;
        ronde++; Speelhal.bezig(goed); volgende();
      });
      box.appendChild(b);
    });
  }
  function einde() { klaar = true; Speelhal.klaar({ score: goed, zetten: RONDES, gewonnen: goed >= 5,
    detail: goed + " van " + RONDES + " vlaggen goed" }); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
