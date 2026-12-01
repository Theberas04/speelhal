// Lingo met zes letters -- de eerste letter is al bekend.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["bakker", "gitaar", "school", "zuster", "straat", "dokter", "koning", "vriend",
    "herfst", "tulpen", "poster", "muziek", "kussen", "lampen", "zeilen", "banken", "kamers",
    "kasten", "borden", "tafels", "boeken", "sokken", "vissen", "jongen", "zanger", "buiten",
    "binnen", "morgen", "lekker", "kracht"];
  var POGINGEN = 5;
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
  invoer.maxLength = 6;
  invoer.style.cssText = "font:600 1.3rem system-ui;padding:.5rem .8rem;border:1px solid #e6e8f0;" +
    "border-radius:10px;text-align:center;text-transform:uppercase;width:250px";
  invoer.placeholder = "zes letters";

  function nieuw() {
    woord = WOORDEN[Math.floor(Math.random() * WOORDEN.length)];
    rijen = []; klaar = false;
    invoer.value = ""; invoer.disabled = false;
    klad.textContent = "Het woord begint met " + woord[0].toUpperCase() + ". Je hebt vijf pogingen.";
    Speelhal.bezig(0);
    teken();
    setTimeout(function () { invoer.focus(); }, 50);
  }

  function beoordeel(g) {
    var rest = woord.split(""), uit = [];
    for (var i = 0; i < 6; i++) {
      if (g[i] === woord[i]) { uit[i] = "g"; rest[i] = null; }
      else uit[i] = "?";
    }
    for (var j = 0; j < 6; j++) {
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
    if (g.length !== 6) { klad.textContent = "Typ precies zes letters."; return; }
    if (g[0] !== woord[0]) { klad.textContent = "Het woord begint met " + woord[0].toUpperCase() + "."; return; }
    rijen.push({ g: g, res: beoordeel(g) });
    invoer.value = "";
    Speelhal.bezig(rijen.length);
    if (g === woord) {
      klaar = true; invoer.disabled = true;
      klad.textContent = "Goed! Het woord was " + woord + ".";
      Speelhal.klaar({ score: (POGINGEN - rijen.length + 1) * 20, zetten: rijen.length, gewonnen: true, detail: "in " + rijen.length + " pogingen" });
    } else if (rijen.length >= POGINGEN) {
      klaar = true; invoer.disabled = true;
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
        var bg = rij.res[i] === "g" ? "#0f9d58" : rij.res[i] === "y" ? "#e8b400" : "#eef1f8";
        vak.style.cssText = "width:46px;height:46px;display:flex;align-items:center;justify-content:center;" +
          "border-radius:8px;font:700 1.2rem system-ui;text-transform:uppercase;background:" + bg + ";color:#fff";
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
