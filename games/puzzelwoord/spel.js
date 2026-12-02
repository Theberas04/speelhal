// Puzzelwoord: vind het woord dat tussen de letters verstopt zit.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 12, WOORDEN = ["APPEL", "FIETS", "MOLEN", "TREIN", "BLOEM", "SCHAAP"];
  var ALFA = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  var letters, gevonden, gevondenVak, start, klaar, begin;
  var kader = document.createElement("div");
  kader.style.cssText = "max-width:460px;width:100%;display:flex;flex-direction:column;gap:.6rem;align-items:center;overflow:auto;";
  vlak.appendChild(kader);
  var rooster = document.createElement("div");
  rooster.style.cssText = "display:grid;gap:2px;grid-template-columns:repeat(" + N + ", 1fr);width:100%;";
  kader.appendChild(rooster);
  var lijst = document.createElement("p");
  lijst.className = "klad"; lijst.style.margin = "0"; lijst.style.textAlign = "center";
  kader.appendChild(lijst);
  var tussen = document.createElement("p");
  tussen.className = "klad"; tussen.style.margin = "0"; tussen.style.minHeight = "1.2em";
  kader.appendChild(tussen);
  function idx(r, c) { return r * N + c; }
  function plaats(w) {
    for (var poging = 0; poging < 200; poging++) {
      var hor = Math.random() < 0.5;
      var r = Math.floor(Math.random() * N), c = Math.floor(Math.random() * N);
      if (hor ? c + w.length > N : r + w.length > N) continue;
      var kan = true;
      for (var i = 0; i < w.length; i++) {
        var rr = hor ? r : r + i, cc = hor ? c + i : c, h = letters[idx(rr, cc)];
        if (h && h !== w[i]) { kan = false; break; }
      }
      if (!kan) continue;
      for (var j = 0; j < w.length; j++) { var r2 = hor ? r : r + j, c2 = hor ? c + j : c; letters[idx(r2, c2)] = w[j]; }
      return true;
    }
    return false;
  }
  function teken() {
    rooster.innerHTML = "";
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      var d = document.createElement("div");
      var i = idx(r, c);
      var isStart = start && start[0] === r && start[1] === c;
      d.style.cssText = "aspect-ratio:1;background:" + (isStart ? "#fde68a" : (gevondenVak[i] ? "#d7f5e3" : "#f1f2f7")) +
        ";border-radius:4px;display:grid;place-items:center;font-weight:700;font-size:.78rem;cursor:pointer;";
      d.textContent = letters[i] || "";
      (function (rr, cc) { d.addEventListener("click", function () { klik(rr, cc); }); })(r, c);
      rooster.appendChild(d);
    }
    var nog = WOORDEN.filter(function (w) { return gevonden.indexOf(w) < 0; });
    lijst.textContent = "Nog te vinden: " + (nog.join(", ") || "alles!");
  }
  function klik(r, c) {
    if (klaar) return;
    if (!start) { start = [r, c]; return teken(); }
    var r0 = start[0], c0 = start[1], woord = "";
    if (r === r0) { for (var cc = Math.min(c0, c); cc <= Math.max(c0, c); cc++) woord += letters[idx(r, cc)]; }
    else if (c === c0) { for (var rr = Math.min(r0, r); rr <= Math.max(r0, r); rr++) woord += letters[idx(rr, c)]; }
    var cellen = [];
    if (r === r0) { for (var t = Math.min(c0, c); t <= Math.max(c0, c); t++) cellen.push(idx(r, t)); }
    else if (c === c0) { for (var u = Math.min(r0, r); u <= Math.max(r0, r); u++) cellen.push(idx(u, c)); }
    start = null;
    if (woord.length >= 3 && WOORDEN.indexOf(woord) >= 0 && gevonden.indexOf(woord) < 0) {
      gevonden.push(woord);
      cellen.forEach(function (i) { gevondenVak[i] = true; });
      tussen.textContent = "Gevonden: " + woord + "!";
      Speelhal.bezig(gevonden.length);
    } else tussen.textContent = "Dat is geen woord uit de lijst.";
    teken();
    if (gevonden.length === WOORDEN.length) einde();
  }
  function einde() {
    klaar = true;
    tussen.textContent = "Alle woorden gevonden!";
    Speelhal.klaar({ score: gevonden.length * 100, tijdMs: Date.now() - begin, zetten: gevonden.length, gewonnen: true, detail: gevonden.length + " woorden gevonden" });
  }
  function nieuw() {
    letters = new Array(N * N).fill(0);
    WOORDEN.slice().sort(function () { return Math.random() - 0.5; }).forEach(plaats);
    for (var i = 0; i < N * N; i++) if (!letters[i]) letters[i] = ALFA[Math.floor(Math.random() * 26)];
    gevonden = []; gevondenVak = {}; start = null; klaar = false; begin = Date.now();
    tussen.textContent = "Klik het eerste en het laatste vakje van een woord.";
    Speelhal.bezig(0); teken();
  }
  window.spelOpnieuw = nieuw; nieuw();
})();