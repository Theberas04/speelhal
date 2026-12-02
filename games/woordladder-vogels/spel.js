// Woordladder: vogels: Verander steeds een letter tussen twee vogels.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KETEN = ["EEND", "EIND", "WIND", "WAND", "LAND", "LANS", "GANS"];                // vaste, kloppende ladder
  var TOEGESTAAN = {}; KETEN.forEach(function (w) { TOEGESTAAN[w] = true; });
  var start, doel, gebruikt, zetten, klaar;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;align-items:center;max-width:560px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p"); klad.className = "klad";
  vlak.appendChild(klad);
  var spoor = document.createElement("div");
  spoor.style.cssText = "font:700 1.3rem system-ui;letter-spacing:.15rem;text-transform:uppercase;text-align:center";
  vlak.appendChild(spoor);
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.autocapitalize = "characters";
  invoer.style.cssText = "font:600 1.3rem system-ui;padding:.6rem .8rem;border:1px solid #e6e8f0;border-radius:10px;text-align:center;text-transform:uppercase;max-width:90%";
  invoer.placeholder = "typ een woord";

  function nieuw() {
    var om = Math.random() < 0.5;
    start = om ? KETEN[0] : KETEN[KETEN.length - 1];
    doel = om ? KETEN[KETEN.length - 1] : KETEN[0];
    gebruikt = [start]; zetten = 0; klaar = false;
    invoer.value = ""; invoer.disabled = false;
    klad.textContent = "Verander telkens \u00e9\u00e9n letter en kom van " + start + " bij " + doel + ". Elk tussenwoord moet een bestaand woord zijn.";
    Speelhal.bezig(0);
    teken();
    invoer.focus();
  }

  function verschil(a, b) {
    if (a.length !== b.length) return 99;
    var n = 0;
    for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) n++;
    return n;
  }

  function raad() {
    if (klaar) return;
    var w = invoer.value.trim().toUpperCase();
    invoer.value = "";
    if (!w) return;
    if (!TOEGESTAAN[w]) { klad.textContent = "\"" + w + "\" is geen woord uit deze ladder. Probeer een andere stap."; return; }
    if (gebruikt.indexOf(w) >= 0) { klad.textContent = "Dat woord heb je al gebruikt."; return; }
    if (verschil(w, gebruikt[gebruikt.length - 1]) !== 1) { klad.textContent = "Je mag maar \u00e9\u00e9n letter veranderen ten opzichte van het vorige woord."; return; }
    gebruikt.push(w); zetten++;
    Speelhal.bezig(zetten);
    if (w === doel) {
      klaar = true; invoer.disabled = true;
      klad.textContent = "Gelukt in " + zetten + " stappen!";
      teken();
      Speelhal.klaar({ score: zetten, zetten: zetten, gewonnen: true, detail: zetten + " stappen" });
      return;
    }
    klad.textContent = "Goede stap. Nog " + (verschil(w, doel)) + " stap(pen) te gaan.";
    teken();
    invoer.focus();
  }

  function teken() {
    spoor.textContent = gebruikt.join(" \u2192 ") + " \u2192 " + (gebruikt[gebruikt.length - 1] === doel ? "\u2713" : doel);
  }

  var lijst = document.createElement("div");
  lijst.style.cssText = "display:flex;gap:8px;justify-content:center;flex-wrap:wrap";
  scherm.appendChild(lijst);
  scherm.appendChild(invoer);
  var knop = document.createElement("button");
  knop.className = "knopje klein"; knop.textContent = "Stap zetten";
  knop.addEventListener("click", raad);
  scherm.appendChild(knop);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") raad(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
