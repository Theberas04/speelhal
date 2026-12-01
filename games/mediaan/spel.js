// Mediaan: Het middelste getal.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var score, goed, fout, aantal, klaar = false, vraag = "", antwoord = 0, begin = 0, klok;
  var TOTAAL = 10, LIMIET = 120;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);
  var invoer = document.createElement("input");
  invoer.type = "text";
  invoer.inputMode = "numeric";
  invoer.autocomplete = "off";
  invoer.style.cssText = "font:700 1.5rem system-ui;padding:.5rem .9rem;border:1px solid #e6e8f0;border-radius:10px;width:240px;text-align:center";

  var GEN = function () {
    var n = [];
    for (var i = 0; i < 5; i++) n.push(1 + Math.floor(Math.random() * 99));
    var s = n.slice().sort(function (a, b) { return a - b; });
    return { vraag: "Mediaan van " + n.join(", ") + "?", antwoord: s[2] };
  };

  function isGoed(ruw) {
    var x = Number(ruw);
    return isFinite(x) && Math.abs(x - antwoord) < 0.011;
  }

  function nieuweVraag() {
    var som = GEN();
    vraag = som.vraag;
    antwoord = som.antwoord;
    invoer.value = "";
    invoer.placeholder = "typ je antwoord";
    teken();
    invoer.focus();
  }

  function nieuw() {
    score = 0; goed = 0; fout = 0; aantal = 0; klaar = false;
    begin = Date.now();
    Speelhal.bezig(0);
    klad.textContent = "Tien vragen; hoe sneller, hoe beter.";
    nieuweVraag();
    clearInterval(klok);
    klok = setInterval(function () {
      var s = Math.floor((Date.now() - begin) / 1000);
      klad.textContent = "Vraag " + (aantal + 1) + " van " + TOTAAL + " -- " + Speelhal.hulp.klok(s);
      if (s >= LIMIET) einde(false);
    }, 500);
  }

  function geefAntwoord() {
    if (klaar) return;
    var ruw = invoer.value.trim().replace(",", ".");
    if (ruw === "") return;
    if (isGoed(ruw)) {
      goed++; aantal++;
      score = goed;
      Speelhal.bezig(goed);
      if (aantal >= TOTAAL) { einde(true); return; }
      nieuweVraag();
    } else {
      fout++;
      invoer.value = "";
      invoer.placeholder = "nog niet goed";
    }
  }

  function einde(gewonnen) {
    klaar = true;
    clearInterval(klok);
    var ms = gewonnen ? (Date.now() - begin) : LIMIET * 1000;
    scherm.innerHTML = "";
    klad.textContent = gewonnen ? "Alles goed in " + Speelhal.hulp.klok(ms / 1000) + "." : "De tijd is om.";
    Speelhal.klaar({ score: goed, tijdMs: ms, zetten: goed + fout, gewonnen: gewonnen,
      detail: goed + " van " + TOTAAL + " goed" });
  }

  function teken() {
    scherm.innerHTML = "";
    var vraagvak = document.createElement("div");
    vraagvak.style.cssText = "font:700 1.9rem system-ui;text-align:center";
    vraagvak.textContent = vraag;
    scherm.appendChild(vraagvak);
    scherm.appendChild(invoer);
    var knop = document.createElement("button");
    knop.className = "knopje klein";
    knop.textContent = "Antwoorden";
    knop.addEventListener("click", geefAntwoord);
    scherm.appendChild(knop);
  }

  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") geefAntwoord(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
