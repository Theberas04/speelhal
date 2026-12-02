// Lettergrepen: tik de stukjes van woorden uit de zomer in de juiste volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [["zo", "mer"], ["strand"], ["zon", "ne", "hoed"], ["ijs", "je"], ["pa", "ra", "sol"], ["va", "kan", "tie"], ["wa", "ter", "me", "loen"], ["kam", "pe", "ren"], ["pick", "nick"], ["zon", "ne", "bloem"]];
  var huidig, juist, stukken, gebouwd, volgorde, begin, klaar, fout;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    volgorde = 0; gebouwd = []; klaar = false; fout = 0; begin = performance.now();
    Speelhal.bezig(0);
    laad();
    clearInterval(window.__lgKlok);
    window.__lgKlok = setInterval(function () {
      if (!klaar) klad.textContent = "Woord " + (volgorde + 1) + " van " + WOORDEN.length + " -- " + ((performance.now() - begin) / 1000).toFixed(1) + " s";
    }, 200);
  }
  function laad() {
    if (volgorde >= WOORDEN.length) { einde(); return; }
    juist = WOORDEN[volgorde];
    huidig = juist.slice();
    stukken = juist.slice();
    for (var i = stukken.length - 1; i > 0; i--) {
      var r = Math.floor(Math.random() * (i + 1));
      var t = stukken[i]; stukken[i] = stukken[r]; stukken[r] = t;
    }
    gebouwd = [];
    teken();
  }
  function tik(i) {
    if (klaar) return;
    if (stukken[i] !== juist[gebouwd.length]) {
      fout++;
      klad.textContent = "Niet dat stukje -- kijk naar de lettergrepen.";
      return;
    }
    gebouwd.push(i);
    teken();
    if (gebouwd.length === juist.length) {
      volgorde++;
      klad.textContent = "Goed: " + juist.join("");
      setTimeout(function () { if (!klaar) laad(); }, 450);
    }
  }
  function einde() {
    klaar = true;
    clearInterval(window.__lgKlok);
    var ms = Math.round(performance.now() - begin);
    scherm.innerHTML = "";
    klad.textContent = "Klaar in " + (ms / 1000).toFixed(1) + " s (" + fout + " fout).";
    Speelhal.klaar({ score: Math.round(ms / 1000), tijdMs: ms, zetten: fout, gewonnen: true, detail: WOORDEN.length + " woorden" });
  }
  function teken() {
    scherm.innerHTML = "";
    var doel = document.createElement("div");
    doel.style.cssText = "font:700 1.1rem system-ui;color:#6b7280";
    doel.textContent = huidig.length + " lettergrepen";
    scherm.appendChild(doel);
    var rij = document.createElement("div");
    rij.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;justify-content:center";
    stukken.forEach(function (s, i) {
      if (gebouwd.indexOf(i) >= 0) return;
      var k = document.createElement("button");
      k.type = "button";
      k.className = "knopje klein";
      k.style.fontSize = "1.1rem";
      k.textContent = s;
      k.addEventListener("click", function () { tik(i); });
      rij.appendChild(k);
    });
    scherm.appendChild(rij);
    var tot = document.createElement("div");
    tot.style.cssText = "font:800 1.8rem system-ui;color:#2563eb;letter-spacing:.2rem";
    tot.textContent = gebouwd.map(function (i) { return stukken[i]; }).join("");
    scherm.appendChild(tot);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();