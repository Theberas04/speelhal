// Sommenrace: typ zoveel mogelijk antwoorden goed, zo snel als je kunt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 8, nr = 0, goed = 0, klaar = false, start = 0, huidig;
  var voort = document.createElement("p"); voort.className = "klad";
  var kop = document.createElement("p"); kop.className = "vraag"; kop.style.fontSize = "1.4rem";
  var rij = document.createElement("div");
  rij.style.cssText = "display:flex;gap:10px;justify-content:center;flex-wrap:wrap;align-items:center;";
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.inputMode = "numeric"; invoer.autocomplete = "off";
  invoer.style.cssText = "font-size:1.3rem;padding:12px 14px;width:150px;border:1px solid #cbd2e0;border-radius:10px;text-align:center;";
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje"; knop.textContent = "Antwoord";
  rij.appendChild(invoer); rij.appendChild(knop);
  vlak.appendChild(voort); vlak.appendChild(kop); vlak.appendChild(rij);

  function genereer() {
    var r = Math.floor(Math.random() * 4), a, b;
    if (r === 0) { a = 2 + Math.floor(Math.random() * 8); return { vraag: a + " kg = ? g", antwoord: a * 1000 }; }
    if (r === 1) { a = 1 + Math.floor(Math.random() * 9); return { vraag: (a * 1000) + " g = ? kg", antwoord: a }; }
    if (r === 2) { a = 1 + Math.floor(Math.random() * 4); b = (1 + Math.floor(Math.random() * 9)) * 100; return { vraag: a + " kg + " + b + " g = ? g", antwoord: a * 1000 + b }; }
    a = (1 + Math.floor(Math.random() * 6)) * 250; b = (1 + Math.floor(Math.random() * 4)) * 250; return { vraag: a + " g + " + b + " g = ? g", antwoord: a + b };
  }

  function nieuw() { nr = 0; goed = 0; klaar = false; start = Date.now(); invoer.value = ""; Speelhal.bezig(0); teken(); }
  function teken() {
    if (nr >= AANTAL) return einde();
    huidig = genereer();
    kop.textContent = huidig.vraag;
    voort.textContent = "Som " + (nr + 1) + " van " + AANTAL + " \u2014 goed: " + goed;
    invoer.value = ""; invoer.focus();
  }
  function check() {
    if (klaar) return;
    var w = parseInt(String(invoer.value).replace(/[^0-9-]/g, ""), 10);
    if (isNaN(w)) return;
    if (w === huidig.antwoord) goed++;
    nr++;
    Speelhal.bezig(Math.round(goed * 100 / AANTAL));
    teken();
  }
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") check(); });
  knop.addEventListener("click", check);
  function einde() {
    klaar = true;
    var t = Date.now() - start;
    Speelhal.klaar({ score: goed, tijdMs: t, zetten: nr, gewonnen: goed >= Math.ceil(AANTAL * 0.6),
      detail: goed + " van " + AANTAL + " goed in " + (t / 1000).toFixed(1) + " s" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
