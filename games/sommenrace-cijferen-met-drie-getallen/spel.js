// Sommenrace: maak tien sommen zo snel als je kunt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var maakVraag = function () {
  var a = 10 + Math.floor(Math.random() * 90);
  var b = 10 + Math.floor(Math.random() * 90);
  var c = 10 + Math.floor(Math.random() * 90);
  if (Math.random() < 0.6) return { vraag: a + " + " + b + " + " + c, antwoord: a + b + c };
  return { vraag: a + " + " + b + " - " + c, antwoord: a + b - c };
};
  var TOTAAL = 10;
  var vraag, antwoord, gedaan, fout, klaar, start, klokLoop;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);
  var invoer = document.createElement("input");
  invoer.type = "text";
  invoer.inputMode = "numeric";
  invoer.style.cssText = "font:700 1.5rem system-ui;padding:.5rem .9rem;border:1px solid #e6e8f0;border-radius:10px;width:180px;text-align:center";

  function nieuweVraag() {
    var q = maakVraag();
    vraag = q.vraag;
    antwoord = q.antwoord;
    invoer.value = "";
    teken();
  }
  function nieuw() {
    gedaan = 0; fout = 0; klaar = false; start = performance.now();
    Speelhal.bezig(0);
    nieuweVraag();
    clearInterval(klokLoop);
    klokLoop = setInterval(function () {
      if (!klaar) klad.textContent = "Som " + (gedaan + 1) + " van " + TOTAAL + " -- " + ((performance.now() - start) / 1000).toFixed(1) + " s";
    }, 100);
  }
  function geef() {
    if (klaar || invoer.value.trim() === "") return;
    if (Number(invoer.value.trim()) === antwoord) {
      gedaan++;
      if (gedaan >= TOTAAL) { einde(); return; }
      nieuweVraag();
    } else {
      fout++;
      invoer.placeholder = "nog niet...";
      invoer.value = "";
    }
  }
  function einde() {
    klaar = true;
    clearInterval(klokLoop);
    var ms = Math.round(performance.now() - start);
    scherm.innerHTML = "";
    klad.textContent = "Klaar in " + (ms / 1000).toFixed(1) + " s met " + fout + " fout.";
    Speelhal.klaar({ score: Math.round(ms / 1000), tijdMs: ms, zetten: fout, gewonnen: true, detail: TOTAAL + " sommen in " + (ms / 1000).toFixed(1) + " s" });
  }
  function teken() {
    scherm.innerHTML = "";
    var v = document.createElement("div");
    v.style.cssText = "font:700 2rem system-ui";
    v.textContent = vraag;
    scherm.appendChild(v);
    scherm.appendChild(invoer);
    var k = document.createElement("button");
    k.type = "button"; k.className = "knopje klein"; k.textContent = "Antwoorden";
    k.addEventListener("click", geef);
    scherm.appendChild(k);
    invoer.focus();
  }
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") geef(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();