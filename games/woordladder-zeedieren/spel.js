// Woordladder Woordladder: zeedieren: verander telkens een letter.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KETEN = ["ROG", "ROT", "RAT", "RAS", "BAS", "AAS", "AAL"];
  var WOORDBOEK = ["ROG", "ROT", "RAT", "RAS", "BAS", "AAS", "AAL"];
  var start, doel, gebruikt, zetten, klaar;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;align-items:center;max-width:560px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p"); klad.className = "klad";
  vlak.appendChild(klad);
  var spoor = document.createElement("div");
  spoor.style.cssText = "font:700 1.2rem system-ui;letter-spacing:.12rem;text-transform:uppercase;text-align:center;word-break:break-word";
  scherm.appendChild(spoor);
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.autocapitalize = "characters"; invoer.autocomplete = "off"; invoer.spellcheck = false;
  invoer.style.cssText = "font:600 1.3rem system-ui;padding:.6rem .8rem;border:1px solid #e6e8f0;border-radius:10px;text-align:center;text-transform:uppercase;max-width:90%;width:14rem";
  invoer.placeholder = "typ een woord";
  var knop = document.createElement("button");
  knop.className = "knopje klein"; knop.textContent = "Stap zetten";
  scherm.appendChild(invoer); scherm.appendChild(knop);

  function nieuw() {
    var om = Math.random() < 0.5;
    start = om ? KETEN[0] : KETEN[KETEN.length - 1];
    doel = om ? KETEN[KETEN.length - 1] : KETEN[0];
    gebruikt = [start]; zetten = 0; klaar = false;
    invoer.value = ""; invoer.disabled = false;
    klad.textContent = "Verander telkens een letter en kom van " + start + " bij " + doel + ". Elk tussenwoord moet een bestaand woord zijn.";
    Speelhal.bezig(0);
    teken();
    if (invoer.focus) { try { invoer.focus(); } catch (e) {} }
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
    if (WOORDBOEK.indexOf(w) < 0) { klad.textContent = "\"" + w + "\" is geen woord uit deze ladder. Probeer een andere stap."; return; }
    if (gebruikt.indexOf(w) >= 0) { klad.textContent = "Dat woord heb je al gebruikt."; return; }
    if (verschil(w, gebruikt[gebruikt.length - 1]) !== 1) { klad.textContent = "Je mag maar een letter veranderen ten opzichte van het vorige woord."; return; }
    gebruikt.push(w); zetten++;
    Speelhal.bezig(zetten);
    if (w === doel) {
      klaar = true; invoer.disabled = true;
      klad.textContent = "Gelukt in " + zetten + " stappen!";
      teken();
      Speelhal.klaar({ score: Math.max(0, 100 - zetten * 5), zetten: zetten, gewonnen: true, detail: zetten + " stappen" });
      return;
    }
    klad.textContent = "Goede stap. Nog " + verschil(w, doel) + " stap(pen) te gaan.";
    teken();
    if (invoer.focus) { try { invoer.focus(); } catch (e) {} }
  }

  function teken() {
    spoor.textContent = gebruikt.join(" \u2192 ") + " \u2192 " + (gebruikt[gebruikt.length - 1] === doel ? "\u2713" : doel);
  }

  knop.addEventListener("click", raad);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") raad(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();