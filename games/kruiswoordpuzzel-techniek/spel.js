// Kruiswoordpuzzel: techniek: vul de woorden in het rooster.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");

  var WOORDEN = [["robot", "machine die werk doet"], ["kabel", "draad voor stroom"], ["motor", "zet iets in beweging"], ["lamp", "geeft licht"], ["radar", "speurt met radiogolven"], ["sensor", "voelt iets en geeft signaal"], ["batterij", "bewaart stroom"], ["laser", "smalle lichtbundel"]];
  var N = 15, vakken, oplossing, klaar = false, beginTijd = 0;
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  uitleg.textContent = "Typ de letters in de vakjes en klik op Controleer.";
  var roosterEl = document.createElement("div");
  roosterEl.className = "grid";
  roosterEl.style.cssText = "grid-template-columns:repeat(15,26px);gap:2px;justify-content:center;margin:12px 0;";
  var clues = document.createElement("p");
  clues.className = "klein";
  var rij = document.createElement("div");
  rij.className = "row";
  var knop = document.createElement("button");
  knop.className = "knopje"; knop.textContent = "Controleer";
  knop.addEventListener("click", controleer);
  rij.appendChild(knop);
  var melding = document.createElement("p");
  melding.className = "klein";
  vlak.appendChild(uitleg); vlak.appendChild(roosterEl); vlak.appendChild(clues); vlak.appendChild(rij); vlak.appendChild(melding);

  function leeg() { var a = []; for (var i = 0; i < N * N; i++) a.push(""); return a; }

  function plaats() {
    oplossing = leeg(); vakken = leeg();
    var geplaatst = [];
    var woorden = WOORDEN.slice().sort(function (a, b) { return b[0].length - a[0].length; });
    var eerste = woorden.shift();
    var r = Math.floor(N / 2), c = Math.floor((N - eerste[0].length) / 2);
    for (var k = 0; k < eerste[0].length; k++) { oplossing[r * N + c + k] = eerste[0][k]; vakken[r * N + c + k] = "h"; }
    geplaatst.push({ w: eerste[0], clue: eerste[1], r: r, c: c, h: true });

    woorden.forEach(function (item) {
      var w = item[0];
      var beste = null;
      for (var p = 0; p < geplaatst.length; p++) {
        var g = geplaatst[p];
        for (var i = 0; i < w.length; i++) {
          for (var j = 0; j < g.w.length; j++) {
            if (w[i] !== g.w[j]) continue;
            var horizontaal = !g.h;
            var sr, sc;
            if (horizontaal) { sr = g.r - i; sc = g.c + j; }
            else { sr = g.r + j; sc = g.c - i; }
            var er = horizontaal ? sc + w.length - 1 : sr + w.length - 1;
            if (sr < 0 || sc < 0 || er >= N || (horizontaal ? sr >= N : sc >= N)) continue;
            var kan = true;
            for (var k2 = 0; k2 < w.length; k2++) {
              var rr = horizontaal ? sr : sr + k2, cc = horizontaal ? sc + k2 : sc;
              if (rr < 0 || cc < 0 || rr >= N || cc >= N) { kan = false; break; }
              var cur = oplossing[rr * N + cc];
              if (cur && cur !== w[k2]) { kan = false; break; }
              if (!cur) {
                var buur = horizontaal ? (vakken[(rr - 1) * N + cc] || vakken[(rr + 1) * N + cc]) : (vakken[rr * N + cc - 1] || vakken[rr * N + cc + 1]);
                if (buur) { kan = false; break; }
              }
            }
            if (kan) {
              var kruist = 0;
              for (var k3 = 0; k3 < w.length; k3++) { var r3 = horizontaal ? sr : sr + k3, c3 = horizontaal ? sc + k3 : sc; if (oplossing[r3 * N + c3]) kruist++; }
              if (kruist > 0) { beste = { r: sr, c: sc, h: horizontaal }; break; }
            }
          }
          if (beste) break;
        }
        if (beste) break;
      }
      if (beste) {
        for (var k4 = 0; k4 < w.length; k4++) { var rr2 = beste.h ? beste.r : beste.r + k4, cc2 = beste.h ? beste.c + k4 : beste.c; oplossing[rr2 * N + cc2] = w[k4]; if (vakken[rr2 * N + cc2] !== "h") vakken[rr2 * N + cc2] = "v"; }
        geplaatst.push({ w: w, clue: item[1], r: beste.r, c: beste.c, h: beste.h });
      }
    });
    return geplaatst;
  }

  function nieuw() {
    klaar = false; beginTijd = Date.now(); melding.textContent = "";
    var g = plaats();
    clues.textContent = "Woorden: " + g.map(function (x, i) { return (i + 1) + ". " + x.clue + " (" + x.w.length + ")"; }).join("  |  ");
    Speelhal.bezig(0);
    teken();
  }
  function teken() {
    roosterEl.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      var d = document.createElement("div");
      d.style.cssText = "width:26px;height:26px;";
      if (vakken[i]) {
        var inp = document.createElement("input");
        inp.maxLength = 1; inp.dataset.i = i; inp.setAttribute("aria-label", "vak");
        inp.style.cssText = "width:26px;height:26px;text-align:center;font-size:0.85rem;border:1px solid #cbd5e1;border-radius:3px;padding:0;text-transform:uppercase;";
        d.appendChild(inp);
      }
      roosterEl.appendChild(d);
    }
  }
  function controleer() {
    if (klaar) return;
    var inputs = roosterEl.querySelectorAll("input"), fout = 0;
    for (var i = 0; i < inputs.length; i++) {
      var idx = +inputs[i].dataset.i;
      if (inputs[i].value.toUpperCase() === oplossing[idx]) { inputs[i].style.background = "#bbf7d0"; }
      else { inputs[i].style.background = "#fecaca"; fout++; }
    }
    if (fout === 0) {
      klaar = true; var ms = Date.now() - beginTijd;
      Speelhal.klaar({ score: Math.round(ms / 1000), tijdMs: ms, zetten: 0, gewonnen: true, detail: "kruiswoordpuzzel opgelost" });
      melding.style.color = "#0f9d58"; melding.textContent = "Helemaal goed!";
    } else { melding.style.color = "#c0272d"; melding.textContent = fout + " vakje(s) nog niet goed."; }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
