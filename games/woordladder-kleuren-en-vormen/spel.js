// Woordladder: kleuren en vormen -- verander steeds een letter en kom bij het doel.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PAREN = [["ROOD", "GEEL"], ["ROOD", "ROZE"], ["ZWART", "BRUIN"], ["BLAUW", "GROEN"], ["BRUIN", "PAARS"]];
  var AANTAL = 3;
  var reeks, nr, huidig, doel, keten, zetten, klaar, begin, bezig;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px";
  vlak.appendChild(scherm);
  var teller = document.createElement("p"); teller.className = "klad";
  var kop = document.createElement("div");
  kop.style.cssText = "font:700 1.3rem system-ui;text-align:center";
  var ketenVak = document.createElement("div");
  ketenVak.style.cssText = "font:600 1.1rem system-ui;text-align:center;word-break:break-word;max-width:520px";
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.autocapitalize = "characters"; invoer.autocomplete = "off";
  invoer.style.cssText = "font:700 1.3rem system-ui;padding:.5rem .9rem;border:1px solid #e6e8f0;border-radius:10px;width:220px;text-align:center;text-transform:uppercase";
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Insturen";
  var melding = document.createElement("p"); melding.className = "klad";
  scherm.appendChild(teller); scherm.appendChild(kop); scherm.appendChild(ketenVak);
  scherm.appendChild(invoer); scherm.appendChild(knop); scherm.appendChild(melding);

  function schud(a) { for (var j = a.length - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[r]; a[r] = t; } return a; }
  function verschillen(a, b) { var n = 0; for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) n++; return n; }

  function startLadder() {
    if (nr >= reeks.length) return einde();
    huidig = reeks[nr][0]; doel = reeks[nr][1];
    keten = [huidig];
    teller.textContent = "Ladder " + (nr + 1) + " van " + AANTAL;
    kop.textContent = "Van " + huidig + " naar " + doel + ". Verander elke stap precies \u00e9\u00e9n letter.";
    toon();
  }

  function toon() {
    ketenVak.textContent = keten.join(" \u2192 ");
    invoer.value = ""; melding.textContent = "";
    invoer.focus();
  }

  function probeer() {
    if (klaar || bezig) return;
    var w = (invoer.value || "").trim().toUpperCase();
    if (w.length !== doel.length) { melding.textContent = "Het woord moet " + doel.length + " letters hebben."; return; }
    if (verschillen(w, huidig) !== 1) { melding.textContent = "Je mag maar \u00e9\u00e9n letter veranderen."; return; }
    zetten++;
    huidig = w; keten.push(w);
    Speelhal.bezig(nr * 10 + keten.length);
    if (w === doel) {
      nr++;
      if (nr >= AANTAL) { einde(); return; }
      bezig = true;
      melding.textContent = "Goed! Volgende ladder.";
      setTimeout(function () { bezig = false; startLadder(); }, 700);
      return;
    }
    toon();
  }

  function einde() {
    klaar = true;
    kop.textContent = "Alle ladders gedaan!";
    ketenVak.textContent = "";
    invoer.disabled = true;
    Speelhal.klaar({ score: 300 - zetten * 5, tijdMs: Date.now() - begin, zetten: zetten, gewonnen: true, detail: AANTAL + " ladders in " + zetten + " stappen" });
  }

  function nieuw() {
    reeks = schud(PAREN.slice()).slice(0, AANTAL);
    nr = 0; zetten = 0; klaar = false; bezig = false; begin = Date.now();
    invoer.disabled = false;
    Speelhal.bezig(0);
    startLadder();
  }
  knop.addEventListener("click", probeer);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") probeer(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();