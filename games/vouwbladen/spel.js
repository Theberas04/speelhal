// Vouwbladen: het papier is dichtgevouwen met gaatjes erin. Wat zie je opengevouwen?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 8, vraag = 0, score = 0, afgelopen = false;

  var N = 4;
  function idx(x, y) { return y * N + x; }
  function leeg() { var p = []; for (var i = 0; i < N * N; i++) p.push(false); return p; }
  function spiegelH(p) { var q = leeg(); for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) q[idx(x, y)] = p[idx(N - 1 - x, y)]; return q; }
  function spiegelV(p) { var q = leeg(); for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) q[idx(x, y)] = p[idx(x, N - 1 - y)]; return q; }
  function rot90(p) { var q = leeg(); for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) q[idx(x, y)] = p[idx(y, N - 1 - x)]; return q; }
  function rot180(p) { return rot90(rot90(p)); }
  function rot270(p) { return rot90(rot180(p)); }
  function willekeurig() {
    var p = leeg();
    var aantal = 4 + Math.floor(Math.random() * 4);
    for (var i = 0; i < aantal; i++) p[Math.floor(Math.random() * N * N)] = true;
    return p;
  }
  function miniBord(p, maat) {
    var g = document.createElement("div");
    g.style.cssText = "display:grid;grid-template-columns:repeat(" + N + "," + maat + "px);gap:3px;justify-content:center;";
    for (var i = 0; i < N * N; i++) {
      var c = document.createElement("div");
      c.style.cssText = "width:" + maat + "px;height:" + maat + "px;border-radius:6px;background:" + (p[i] ? "#3b5bdb" : "#e8efff") + ";";
      g.appendChild(c);
    }
    return g;
  }
  function schud(l) {
    for (var i = l.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = l[i]; l[i] = l[j]; l[j] = t;
    }
    return l;
  }

  var voorbeeld = document.createElement("div");
  voorbeeld.style.cssText = "display:flex;justify-content:center;";
  vlak.appendChild(voorbeeld);

  var regel = document.createElement("p");
  regel.className = "klad";
  vlak.appendChild(regel);

  var optiesVak = document.createElement("div");
  optiesVak.className = "grid";
  optiesVak.style.gridTemplateColumns = "repeat(4, 150px)";
  optiesVak.style.gap = "10px";
  optiesVak.style.justifyContent = "center";
  vlak.appendChild(optiesVak);

  function half() {
    var p = leeg();
    var aantal = 2 + Math.floor(Math.random() * 3);
    for (var i = 0; i < aantal; i++) { var x = Math.floor(Math.random() * (N / 2)); var y = Math.floor(Math.random() * N); p[idx(x, y)] = true; }
    return p;
  }
  function opengevouwen(h) { return spiegelH(h); }

  function nieuw() { vraag = 0; score = 0; afgelopen = false; Speelhal.bezig(0); volgende(); }

  function volgende() {
    if (vraag >= AANTAL) {
      afgelopen = true;
      Speelhal.klaar({ score: score, tijdMs: null, gewonnen: true, detail: score + " van " + AANTAL + " goed" });
      regel.textContent = "Klaar: " + score + " van " + AANTAL + ".";
      optiesVak.innerHTML = ""; voorbeeld.innerHTML = "";
      return;
    }
    var h = half();
    voorbeeld.innerHTML = "";
    var halfBord = miniBord(h, 34);
    halfBord.style.opacity = "0.55";
    voorbeeld.appendChild(halfBord);
    regel.textContent = "Vraag " + (vraag + 1) + " van " + AANTAL + ": gevouwen helft met gaatjes -- wat zie je opengevouwen?";
    var goed = opengevouwen(h);
    var opties = schud([goed, h, spiegelV(goed), leeg()]);
    optiesVak.innerHTML = "";
    opties.forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje"; b.style.cssText = "padding:8px;border-radius:12px;";
      b.appendChild(miniBord(o, 30));
      b.addEventListener("click", function () { kies(o, goed); });
      optiesVak.appendChild(b);
    });
  }

  function kies(o, goed) {
    if (afgelopen) return;
    if (o.join("") === goed.join("")) { score += 10; Speelhal.bezig(score); }
    vraag += 1; volgende();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
