// Bingo: kleding -- streep de woorden weg die omgeroepen worden.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var POOL = ["broek", "trui", "jurk", "muts", "sjaal", "laars", "vest", "riem", "rok", "das", "sok", "pet"];
  var kader = document.createElement("div");
  kader.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:480px;width:100%";
  vlak.appendChild(kader);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var oproepEl, kaartEl, cellen, geroepen, kaart, klaar, start, klok, wachtrij, score;
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuw() {
    clearInterval(klok);
    geroepen = {}; klaar = false; start = Date.now(); score = 0;
    kaart = schud(POOL).slice(0, 9);
    wachtrij = schud(POOL.concat(POOL));
    kader.innerHTML = ""; klad.textContent = ""; Speelhal.bezig(0);
    oproepEl = document.createElement("div");
    oproepEl.style.cssText = "font:700 1.5rem system-ui;min-height:2.2rem;color:#2563eb;text-align:center;text-transform:capitalize";
    kaartEl = document.createElement("div"); kaartEl.style.cssText = "display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%";
    kader.appendChild(oproepEl); kader.appendChild(kaartEl);
    cellen = {};
    kaart.forEach(function (w) {
      var b = document.createElement("button"); b.className = "knopje klein"; b.textContent = w;
      b.style.cssText += ";min-height:3.4rem;font-size:1rem;text-transform:capitalize";
      b.addEventListener("click", function () { streeptep(w, b); });
      kaartEl.appendChild(b); cellen[w] = b;
    });
    klad.textContent = "Streep de woorden weg die omgeroepen worden.";
    klok = setInterval(roep, 1500);
    roep();
  }
  function roep() {
    if (klaar) return;
    if (!wachtrij.length) wachtrij = schud(POOL.concat(POOL));
    var w = wachtrij.shift();
    geroepen[w] = true; score++;
    oproepEl.textContent = w;
  }
  function streeptep(w, b) {
    if (klaar || !geroepen[w] || b.classList.contains("weg")) return;
    b.classList.add("weg"); b.style.background = "#d1fae5"; b.style.textDecoration = "line-through";
    if (heeftLijn()) einde();
  }
  function heeftLijn() {
    var m = kaart.map(function (w) { return geroepen[w] || cellen[w].classList.contains("weg"); });
    var L = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    return L.some(function (r) { return m[r[0]] && m[r[1]] && m[r[2]]; });
  }
  function einde() {
    klaar = true; clearInterval(klok);
    klad.textContent = "Bingo!";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - start, zetten: score, gewonnen: true, detail: "bingo na " + score + " oproepen" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();