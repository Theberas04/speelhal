// Wordle met zeven letters (deel 2): een lang woord voor de liefhebber.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var LENGTE = 7, POGINGEN = 6;
  var WOORDEN = ["bloemen","gebakje","sleutel","gordijn","gedicht","olifant","giraffe","pinguin","dolfijn","bergtop","varkens","schapen","geitjes","veulens","kuikens","kittens","puppies","beekjes","zeekoei","poorten","stoelen","betalen","gelopen","geweest","verteld","vertrek","zwemmen","fietsen","vliegen","kruipen"];
  var woord, rijen, klaar;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);
  var invoer = document.createElement("input");
  invoer.type = "text";
  invoer.autocapitalize = "off";
  invoer.maxLength = LENGTE;
  invoer.style.cssText = "font:600 1.3rem system-ui;padding:.5rem .8rem;border:1px solid #e6e8f0;" +
    "border-radius:10px;text-align:center;text-transform:uppercase;width:322px";
  invoer.placeholder = "typ een woord";

  function nieuw() {
    woord = WOORDEN[Math.floor(Math.random() * WOORDEN.length)];
    rijen = []; klaar = false;
    invoer.value = ""; invoer.disabled = false;
    klad.textContent = "Raad het woord van " + LENGTE + " letters in zes pogingen.";
    Speelhal.bezig(0);
    teken();
    setTimeout(function () { invoer.focus(); }, 50);
  }

  function beoordeel(g) {
    var rest = woord.split(""), uit = [];
    for (var i = 0; i < LENGTE; i++) {
      if (g[i] === woord[i]) { uit[i] = "g"; rest[i] = null; }
      else uit[i] = "?";
    }
    for (var j = 0; j < LENGTE; j++) {
      if (uit[j] !== "?") continue;
      var k = rest.indexOf(g[j]);
      if (k >= 0) { uit[j] = "y"; rest[k] = null; }
      else uit[j] = "-";
    }
    return uit;
  }

  function raad() {
    if (klaar) return;
    var g = invoer.value.trim().toLowerCase();
    if (g.length !== LENGTE) { klad.textContent = "Typ een woord van precies " + LENGTE + " letters."; return; }
    rijen.push({ g: g, res: beoordeel(g) });
    invoer.value = "";
    Speelhal.bezig(rijen.length);
    if (g === woord) {
      klaar = true;
      invoer.disabled = true;
      klad.textContent = "Goed! Het woord was " + woord + ".";
      Speelhal.klaar({ score: (POGINGEN - rijen.length + 1) * 20, zetten: rijen.length, gewonnen: true, detail: "geraden in " + rijen.length + " pogingen" });
    } else if (rijen.length >= POGINGEN) {
      klaar = true;
      invoer.disabled = true;
      klad.textContent = "Helaas. Het woord was " + woord + ".";
      Speelhal.klaar({ score: 0, zetten: rijen.length, gewonnen: false, detail: "niet geraden" });
    }
    teken();
  }

  function teken() {
    scherm.innerHTML = "";
    rijen.forEach(function (rij) {
      var lijn = document.createElement("div");
      lijn.style.cssText = "display:flex;gap:6px";
      rij.g.split("").forEach(function (letter, i) {
        var vak = document.createElement("div");
        var kleur = rij.res[i] === "g" ? "#0f9d58" : rij.res[i] === "y" ? "#e8b400" : "#d1d5db";
        vak.style.cssText = "width:44px;height:44px;display:flex;align-items:center;justify-content:center;" +
          "border-radius:8px;font:700 1.2rem system-ui;text-transform:uppercase;" +
          "background:" + (rij.res[i] === "-" ? "#eef1f8" : kleur) + ";color:" + (rij.res[i] === "-" ? "#1f2937" : "#fff");
        vak.textContent = letter;
        lijn.appendChild(vak);
      });
      scherm.appendChild(lijn);
    });
    scherm.appendChild(invoer);
    var knop = document.createElement("button");
    knop.type = "button";
    knop.className = "knopje";
    knop.textContent = "Raden";
    knop.disabled = klaar;
    knop.addEventListener("click", raad);
    scherm.appendChild(knop);
  }

  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") raad(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
