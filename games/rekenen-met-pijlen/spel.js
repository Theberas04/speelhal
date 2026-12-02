// Rekenen met pijlen: volg de pijlen en kom bij het goede getal.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 8;
  var nr, zetten, goed, klaar, keten, begin;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px";
  vlak.appendChild(scherm);
  var teller = document.createElement("p"); teller.className = "klad";
  var ketenVak = document.createElement("div");
  ketenVak.style.cssText = "font:700 1.5rem system-ui;text-align:center;min-height:2.2rem";
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.inputMode = "numeric"; invoer.autocomplete = "off";
  invoer.style.cssText = "font:700 1.5rem system-ui;padding:.5rem .9rem;border:1px solid #e6e8f0;border-radius:10px;width:200px;text-align:center";
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Antwoorden";
  var melding = document.createElement("p"); melding.className = "klad";
  scherm.appendChild(teller); scherm.appendChild(ketenVak);
  scherm.appendChild(invoer); scherm.appendChild(knop); scherm.appendChild(melding);

  function maakKeten() {
    var v = 3 + Math.floor(Math.random() * 8);
    var start = v, stappen = [];
    for (var i = 0; i < 3; i++) {
      var op = ["+", "-", "\u00d7"][Math.floor(Math.random() * 3)];
      var n;
      if (op === "+") { n = 1 + Math.floor(Math.random() * 9); v += n; }
      else if (op === "-") { n = 1 + Math.floor(Math.random() * Math.max(1, Math.min(v - 1, 9))); v -= n; }
      else { n = 2 + Math.floor(Math.random() * 3); v *= n; }
      stappen.push(op + " " + n);
    }
    return { tekst: start + " \u2192 " + stappen.join(" \u2192 ") + " \u2192 ?", antwoord: v };
  }

  function toon() {
    if (klaar) return;
    if (nr >= AANTAL) { einde(); return; }
    keten = maakKeten();
    teller.textContent = "Keten " + (nr + 1) + " van " + AANTAL;
    ketenVak.textContent = keten.tekst;
    invoer.value = ""; melding.textContent = "";
    invoer.focus();
  }

  function probeer() {
    if (klaar) return;
    var t = invoer.value.trim();
    if (t === "") return;
    zetten++;
    if (Number(t) === keten.antwoord) {
      goed++; Speelhal.bezig(goed * 10);
      nr++;
      if (nr >= AANTAL) { einde(); return; }
      toon();
    } else {
      melding.textContent = "Nog niet goed, reken nog eens.";
    }
  }

  function einde() {
    klaar = true;
    ketenVak.textContent = "Klaar!";
    invoer.disabled = true;
    Speelhal.klaar({ score: goed * 10, tijdMs: Date.now() - begin, zetten: zetten,
      gewonnen: goed === AANTAL, detail: goed + " van " + AANTAL + " ketens goed" });
  }

  function nieuw() {
    nr = 0; zetten = 0; goed = 0; klaar = false; begin = Date.now();
    invoer.disabled = false;
    Speelhal.bezig(0);
    toon();
  }
  knop.addEventListener("click", probeer);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") probeer(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();