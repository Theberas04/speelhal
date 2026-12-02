// Monopoly met straten: handel met de bank en probeer rijk te eindigen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var NAMEN = ["Start", "Kalverstraat", "Belasting", "Bonus", "Vrij", "Cafe", "Boete", "Winkelstraat",
    "Erfenis", "Reparatie", "Vrij", "Beurs", "Verzekering", "Loterij", "Huur", "Parkeren"];
  var GELD = [200, 50, -30, 80, 0, 20, -60, 40, 100, -20, 0, 60, -50, 70, -10, 0];
  var RONDEN = 10;
  var positie, cash, worpen, klaar, log;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;align-items:center;max-width:560px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    positie = 0; cash = 500; worpen = 0; klaar = false;
    log = ["Je begint met 500 euro."];
    klad.textContent = "Dobbel " + RONDEN + " keer en probeer zoveel mogelijk geld over te houden.";
    Speelhal.bezig(cash);
    teken();
  }

  function dobbel() {
    if (klaar) return;
    var ogen = 1 + Math.floor(Math.random() * 6);
    positie = (positie + ogen) % 16;
    var verandering = GELD[positie];
    cash += verandering;
    worpen++;
    log.unshift("Worp " + worpen + ": " + ogen + " ogen naar " + NAMEN[positie] +
      " (" + (verandering >= 0 ? "+" : "") + verandering + ")");
    if (cash < 0) {
      klaar = true;
      klad.textContent = "Failliet! Je zakte onder nul.";
      Speelhal.klaar({ score: 0, zetten: worpen, gewonnen: false, detail: "failliet na " + worpen + " worpen" });
      teken();
      return;
    }
    Speelhal.bezig(cash);
    if (worpen >= RONDEN) {
      klaar = true;
      klad.textContent = "Klaar! Je eindigt met " + cash + " euro.";
      Speelhal.klaar({ score: cash, zetten: worpen, gewonnen: cash > 500, detail: cash + " euro na " + worpen + " worpen" });
      teken();
      return;
    }
    teken();
  }

  function teken() {
    scherm.innerHTML = "";
    var bord = document.createElement("div");
    bord.className = "grid";
    bord.style.gridTemplateColumns = "repeat(4, 84px)";
    bord.style.gap = "6px";
    for (var i = 0; i < 16; i++) {
      var vak = document.createElement("div");
      vak.style.cssText = "width:84px;height:60px;display:flex;flex-direction:column;align-items:center;" +
        "justify-content:center;border-radius:10px;font:600 .72rem system-ui;text-align:center;" +
        "background:" + (i === positie ? "#c7d7ff" : "#eef1f8") + ";color:#1f2937";
      vak.textContent = NAMEN[i] + (GELD[i] ? " (" + (GELD[i] > 0 ? "+" : "") + GELD[i] + ")" : "");
      bord.appendChild(vak);
    }
    scherm.appendChild(bord);
    var knop = document.createElement("button");
    knop.type = "button";
    knop.className = "knopje";
    knop.textContent = "Dobbelen";
    knop.disabled = klaar;
    knop.addEventListener("click", dobbel);
    scherm.appendChild(knop);
    var kas = document.createElement("div");
    kas.style.cssText = "font:700 1.1rem system-ui";
    kas.textContent = "Kas: " + cash + " euro -- worp " + worpen + " / " + RONDEN;
    scherm.appendChild(kas);
    var geschiedenis = document.createElement("div");
    geschiedenis.style.cssText = "font:600 .85rem system-ui;color:#6b7280;text-align:left;width:100%;white-space:pre-line";
    geschiedenis.textContent = log.slice(0, 6).join("\n");
    scherm.appendChild(geschiedenis);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
