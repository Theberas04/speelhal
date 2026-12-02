// Patronen: verspringend
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 8, vraag = 0, score = 0, klaarV = false;
  var vraagVak = document.createElement("div");
  vraagVak.style.cssText = "display:flex;gap:8px;justify-content:center;align-items:center;flex-wrap:wrap;min-height:80px;";
  vlak.appendChild(vraagVak);
  var regel = document.createElement("p"); regel.className = "klad"; vlak.appendChild(regel);
  var optiesVak = document.createElement("div");
  optiesVak.style.cssText = "display:grid;grid-template-columns:repeat(4,78px);gap:10px;justify-content:center;margin-top:10px;";
  vlak.appendChild(optiesVak);
  function schud(l) { for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = l[i]; l[i] = l[j]; l[j] = t; } return l; }

  function maak() {
    var a = 6 + Math.floor(Math.random() * 6), d1 = 1 + Math.floor(Math.random() * 4), d2 = 1 + Math.floor(Math.random() * 4);
    if (d2 === d1) d2 = d1 + 1;
    var toon = [], v = a;
    for (var i = 0; i < 4; i++) { toon.push(String(v)); v += (i % 2 === 0 ? d1 : d2); }
    var goed = v;
    var kandidaten = schud([goed, goed + d1, goed - d1, goed + d2, goed - d2, goed + 1]);
    var opties = [];
    kandidaten.forEach(function (x) { if (x > 0 && opties.indexOf(x) < 0 && opties.length < 4) opties.push(x); });
    opties = schud(opties); var gi = opties.indexOf(goed);
    return { toon: toon.concat(["?"]), opties: opties.map(String), goed: gi };
  }
  function vakje(html, extra) {
    var d = document.createElement("div");
    d.style.cssText = "width:60px;height:60px;display:flex;align-items:center;justify-content:center;font-size:1.4rem;border-radius:10px;background:#eef1f9;" + (extra || "");
    d.innerHTML = html;
    return d;
  }
  function nieuw() { vraag = 0; score = 0; klaarV = false; Speelhal.bezig(0); volgende(); }
  function volgende() {
    if (klaarV) return;
    if (vraag >= AANTAL) { klaarV = true; return einde(); }
    var q = maak();
    vraagVak.innerHTML = "";
    if (q.kolommen) { vraagVak.style.display = "grid"; vraagVak.style.gridTemplateColumns = "repeat(" + q.kolommen + ",60px)"; }
    else { vraagVak.style.display = "flex"; }
    q.toon.forEach(function (h) { vraagVak.appendChild(vakje(h, h === "?" ? "background:#fde68a;" : "")); });
    regel.textContent = "Vraag " + (vraag + 1) + " van " + AANTAL + ": wat komt erna?";
    optiesVak.innerHTML = "";
    q.opties.forEach(function (h, idx) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "width:78px;height:78px;font-size:1.5rem;border-radius:12px;display:flex;align-items:center;justify-content:center;";
      b.innerHTML = h;
      b.addEventListener("click", function () { kies(idx === q.goed); });
      optiesVak.appendChild(b);
    });
  }
  function kies(goed) { if (goed) { score += 10; Speelhal.bezig(score); } vraag++; volgende(); }
  function einde() { regel.textContent = "Klaar: " + score + " punten."; Speelhal.klaar({ score: score, gewonnen: score >= AANTAL * 5, detail: score + " punten" }); }
  window.spelOpnieuw = nieuw; nieuw();
})();
