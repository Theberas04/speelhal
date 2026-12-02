// Spiegelbeelden: figuren: welke figuur is links-rechts gespiegeld?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 4, AANTAL = 8, vraag = 0, score = 0, klaarV = false, GOED = "spiegelH";
  var voorbeeld = document.createElement("div"); voorbeeld.style.cssText = "display:flex;justify-content:center;"; vlak.appendChild(voorbeeld);
  var regel = document.createElement("p"); regel.className = "klad"; vlak.appendChild(regel);
  var optiesVak = document.createElement("div"); optiesVak.style.cssText = "display:grid;grid-template-columns:repeat(4,140px);gap:10px;justify-content:center;margin-top:8px;"; vlak.appendChild(optiesVak);
  function idx(x, y) { return y * N + x; }
  function leeg() { var p = []; for (var i = 0; i < N * N; i++) p.push(false); return p; }
  function spiegelH(p) { var q = leeg(); for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) q[idx(x, y)] = p[idx(N - 1 - x, y)]; return q; }
  function spiegelV(p) { var q = leeg(); for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) q[idx(x, y)] = p[idx(x, N - 1 - y)]; return q; }
  function rot90(p) { var q = leeg(); for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) q[idx(x, y)] = p[idx(y, N - 1 - x)]; return q; }
  function rot180(p) { return rot90(rot90(p)); }
  function rot270(p) { return rot90(rot180(p)); }
  function willekeurig() { var p = leeg(); var a = 4 + Math.floor(Math.random() * 4); for (var i = 0; i < a; i++) p[Math.floor(Math.random() * N * N)] = true; return p; }
  function schud(l) { for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = l[i]; l[i] = l[j]; l[j] = t; } return l; }
  function gelijk(a, b) { for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return false; return true; }
  function miniBord(p, maat) {
    var g = document.createElement("div");
    g.style.cssText = "display:grid;grid-template-columns:repeat(" + N + "," + maat + "px);gap:3px;justify-content:center;";
    for (var i = 0; i < N * N; i++) { var c = document.createElement("div"); c.style.cssText = "width:" + maat + "px;height:" + maat + "px;border-radius:6px;background:" + (p[i] ? "#3b5bdb" : "#e8efff") + ";"; g.appendChild(c); }
    return g;
  }
  function nieuw() { vraag = 0; score = 0; klaarV = false; Speelhal.bezig(0); volgende(); }
  function volgende() {
    if (klaarV) return;
    if (vraag >= AANTAL) { klaarV = true; return einde(); }
    var p = willekeurig();
    voorbeeld.innerHTML = ""; voorbeeld.appendChild(miniBord(p, 36));
    regel.textContent = "Vraag " + (vraag + 1) + " van " + AANTAL + ": welke figuur is links-rechts gespiegeld?";
    var goedP = GOED === "spiegelH" ? spiegelH(p) : GOED === "rot90" ? rot90(p) : GOED === "rot180" ? rot180(p) : rot270(p);
    var kandidaten = [p, spiegelH(p), spiegelV(p), rot90(p), rot180(p), rot270(p)];
    var anderen = [];
    kandidaten.forEach(function (o) { if (anderen.length < 3 && !gelijk(o, goedP)) anderen.push(o); });
    var opties = schud(anderen.concat([goedP]));
    optiesVak.innerHTML = "";
    opties.forEach(function (o) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje"; b.style.cssText = "padding:8px;border-radius:12px;";
      b.appendChild(miniBord(o, 32));
      b.addEventListener("click", function () { kies(gelijk(o, goedP)); });
      optiesVak.appendChild(b);
    });
  }
  function kies(goed) { if (goed) { score += 10; Speelhal.bezig(score); } vraag++; volgende(); }
  function einde() { regel.textContent = "Klaar: " + score + " punten."; Speelhal.klaar({ score: score, gewonnen: score >= AANTAL * 5, detail: score + " punten" }); }
  window.spelOpnieuw = nieuw; nieuw();
})();
