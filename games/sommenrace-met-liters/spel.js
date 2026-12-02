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
    var EENH = { L: 1000, dl: 100, cl: 10, ml: 1 };
    var paren = [["L", "dl"], ["L", "cl"], ["dl", "cl"], ["L", "ml"]];
    var r = Math.random();
    if (true && r < 0.4) {
      var keuze = paren[Math.floor(Math.random() * paren.length)];
      var groot = keuze[0], klein = keuze[1];
      var a = 1 + Math.floor(Math.random() * 6), b = 1 + Math.floor(Math.random() * 9);
      var f = EENH[groot] / EENH[klein];
      return { vraag: a + " " + groot + " + " + b + " " + klein + " = ? " + klein, antwoord: a * f + b };
    }
    var pa = paren[Math.floor(Math.random() * paren.length)];
    var bron = pa[0], doel = pa[1];
    var v = 1 + Math.floor(Math.random() * (EENH[bron] / EENH[doel] >= 100 ? 5 : 9));
    return { vraag: v + " " + bron + "_vraag".replace("_vraag", " = ? " + doel), antwoord: v * (EENH[bron] / EENH[doel]) };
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
