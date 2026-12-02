// Lingo met hints: koop letters bij als je vastloopt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["bakker", "gitaar", "school", "zuster", "straat", "dokter", "koning", "vriend",
    "herfst", "tulpen", "poster", "muziek", "kussen", "lampen", "zeilen", "banken", "kamers",
    "kasten", "borden", "tafels", "boeken", "sokken", "vissen", "jongen", "zanger", "buiten",
    "binnen", "morgen", "lekker", "kracht"];
  var POGINGEN = 5, LENGTE = 6;
  var woord, rijen, klaar, hints, kosten;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center";
  vlak.appendChild(scherm);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.autocapitalize = "off"; invoer.maxLength = LENGTE;
  invoer.style.cssText = "font:600 1.3rem system-ui;padding:.5rem .8rem;border:1px solid #e6e8f0;border-radius:10px;text-align:center;text-transform:uppercase;width:250px";
  invoer.placeholder = "zes letters";

  function nieuw() {
    woord = WOORDEN[Math.floor(Math.random() * WOORDEN.length)];
    rijen = []; klaar = false; hints = []; kosten = 0;
    invoer.value = ""; invoer.disabled = false;
    klad.textContent = "Het woord begint met " + woord[0].toUpperCase() + ". Je hebt vijf pogingen.";
    Speelhal.bezig(0);
    teken();
    setTimeout(function () { invoer.focus(); }, 50);
  }
  function beoordeel(g) {
    var rest = woord.split(""), uit = [];
    for (var i = 0; i < LENGTE; i++) { if (g[i] === woord[i]) { uit[i] = "g"; rest[i] = null; } else uit[i] = "?"; }
    for (var j = 0; j < LENGTE; j++) { if (uit[j] !== "?") continue; var k = rest.indexOf(g[j]); if (k >= 0) { uit[j] = "y"; rest[k] = null; } else uit[j] = "-"; }
    return uit;
  }
  function raad() {
    if (klaar) return;
    var g = invoer.value.trim().toLowerCase();
    if (g.length !== LENGTE) { klad.textContent = "Typ precies zes letters."; return; }
    if (g[0] !== woord[0]) { klad.textContent = "Het woord begint met " + woord[0].toUpperCase() + "."; return; }
    rijen.push({ g: g, res: beoordeel(g) });
    invoer.value = "";
    Speelhal.bezig(Math.max(0, rijen.length * 20 - kosten));
    if (g === woord) {
      klaar = true; invoer.disabled = true;
      klad.textContent = "Goed! Het woord was " + woord + ".";
      Speelhal.klaar({ score: Math.max(0, (POGINGEN - rijen.length + 1) * 20 - kosten), zetten: rijen.length, gewonnen: true, detail: "in " + rijen.length + " pogingen, hints " + kosten / 20 });
    } else if (rijen.length >= POGINGEN) {
      klaar = true; invoer.disabled = true;
      klad.textContent = "Helaas. Het woord was " + woord + ".";
      Speelhal.klaar({ score: 0, zetten: rijen.length, gewonnen: false, detail: "niet geraden" });
    }
    teken();
  }
  function koopLetter() {
    if (klaar) return;
    for (var i = 0; i < LENGTE; i++) if (hints.indexOf(i) < 0) {
      hints.push(i); kosten += 20;
      klad.textContent = "Hint: letter " + (i + 1) + " is een " + woord[i].toUpperCase() + ".";
      Speelhal.bezig(kosten);
      teken();
      return;
    }
  }
  function teken() {
    scherm.innerHTML = "";
    rijen.forEach(function (rij) {
      var lijn = document.createElement("div"); lijn.style.cssText = "display:flex;gap:6px";
      rij.g.split("").forEach(function (letter, i) {
        var vak = document.createElement("div");
        var bg = rij.res[i] === "g" ? "#0f9d58" : rij.res[i] === "y" ? "#e8b400" : "#eef1f8";
        vak.style.cssText = "width:46px;height:46px;display:flex;align-items:center;justify-content:center;border-radius:8px;font:700 1.2rem system-ui;text-transform:uppercase;background:" + bg + ";color:#fff";
        vak.textContent = letter; lijn.appendChild(vak);
      });
      scherm.appendChild(lijn);
    });
    if (hints.length) {
      var hl = document.createElement("div");
      hl.style.cssText = "font:600 .9rem system-ui;color:#6b7280";
      hl.textContent = "Hints: " + hints.map(function (i) { return (i + 1) + "=" + woord[i].toUpperCase(); }).join(" ");
      scherm.appendChild(hl);
    }
    scherm.appendChild(invoer);
    var knoppen = document.createElement("div"); knoppen.style.cssText = "display:flex;gap:8px";
    var knop = document.createElement("button"); knop.type = "button"; knop.className = "knopje"; knop.textContent = "Raden"; knop.disabled = klaar;
    knop.addEventListener("click", raad); knoppen.appendChild(knop);
    var hk = document.createElement("button"); hk.type = "button"; hk.className = "knopje klein"; hk.textContent = "Koop letter (-20)"; hk.disabled = klaar;
    hk.addEventListener("click", koopLetter); knoppen.appendChild(hk);
    scherm.appendChild(knoppen);
  }
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") raad(); });
  window.spelOpnieuw = nieuw; nieuw();
})();