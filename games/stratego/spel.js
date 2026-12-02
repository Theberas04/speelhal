// Stratego: vind de vlag van de tegenstander tussen de soldaten en de bommen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 5, soorten, open, geprobeerd, klaar;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;align-items:center";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    soorten = [];
    for (var i = 0; i < N * N; i++) soorten.push("soldaat");
    var plekken = [];
    for (var j = 0; j < N * N; j++) plekken.push(j);
    plekken.sort(function () { return Math.random() - 0.5; });
    soorten[plekken[0]] = "vlag";
    soorten[plekken[1]] = soorten[plekken[2]] = "bom";
    open = new Array(N * N).fill(false);
    geprobeerd = 0; klaar = false;
    klad.textContent = "Vind de vlag in hoogstens 10 pogingen. Pas op de bommen!";
    Speelhal.bezig(0);
    teken();
  }

  function kies(i) {
    if (klaar || open[i]) return;
    open[i] = true;
    geprobeerd++;
    Speelhal.bezig(geprobeerd);
    if (soorten[i] === "vlag") {
      klaar = true;
      klad.textContent = "Gevonden! De vlag lag op vak " + (i + 1) + ".";
      teken();
      Speelhal.klaar({ score: geprobeerd, zetten: geprobeerd, gewonnen: true, detail: "vlag na " + geprobeerd + " pogingen" });
      return;
    }
    if (soorten[i] === "bom") {
      klaar = true;
      klad.textContent = "Boem! Daar lag een bom. Het leger is verslagen.";
      teken();
      Speelhal.klaar({ score: 0, gewonnen: false, detail: "op een bom" });
      return;
    }
    if (geprobeerd >= 10) {
      klaar = true;
      klad.textContent = "Geen pogingen meer. De vlag is niet gevonden.";
      teken();
      Speelhal.klaar({ score: 0, gewonnen: false, detail: "tien pogingen op" });
      return;
    }
    teken();
  }

  function teken() {
    scherm.innerHTML = "";
    var bord = document.createElement("div");
    bord.className = "grid";
    bord.style.gridTemplateColumns = "repeat(" + N + ", 72px)";
    bord.style.gap = "8px";
    for (var i = 0; i < N * N; i++) {
      var vak = document.createElement("button");
      vak.type = "button";
      vak.className = "knopje";
      vak.style.cssText = "width:72px;height:72px;font-size:.95rem;font-weight:700;";
      var inhoud = "?";
      if (open[i]) {
        if (soorten[i] === "vlag") { inhoud = "Vlag"; vak.style.background = "#dcf5e6"; }
        else if (soorten[i] === "bom") { inhoud = "Bom"; vak.style.background = "#fde8e8"; }
        else { inhoud = "Soldaat"; vak.style.background = "#eef1f8"; }
      }
      vak.textContent = inhoud;
      (function (idx) { vak.addEventListener("click", function () { kies(idx); }); })(i);
      bord.appendChild(vak);
    }
    scherm.appendChild(bord);
    var teller = document.createElement("div");
    teller.style.fontWeight = "600";
    teller.textContent = "Pogingen: " + geprobeerd + " / 10";
    scherm.appendChild(teller);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
