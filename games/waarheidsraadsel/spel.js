// // Waarheidsraadsel: Eén liegt, één spreekt de waarheid.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CFG = {"n": 3, "namen": ["Anna", "Bram", "Cato"]};
  var N = CFG.n || 3;
  var namen = CFG.namen || ["A", "B", "C", "D"].slice(0, N);
  var types, uitspraken, keuze, afgelopen, startTijd, zetten;

  var houder = document.createElement("div");
  houder.style.cssText = "display:flex;flex-direction:column;gap:12px;max-width:560px;";
  vlak.appendChild(houder);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Een ridder spreekt altijd de waarheid, een schurk liegt altijd. Wie is wie?";
  vlak.appendChild(klad);
  var meld = document.createElement("p");
  meld.className = "klaar-melding";
  vlak.appendChild(meld);

  function genereer() {
    types = [];
    for (var i = 0; i < N; i++) types.push(Math.random() < 0.5);
    // minstens één ridder en één schurk
    if (types.every(function (t) { return t; })) types[0] = false;
    if (types.every(function (t) { return !t; })) types[0] = true;
    uitspraken = [];
    for (i = 0; i < N; i++) {
      var j = (i + 1 + Math.floor(Math.random() * (N - 1))) % N;
      var waarIsRidder = types[j]; // "j is een ridder" waar?
      // ridder: uitspraak waar; schurk: uitspraak onwaar
      var zegRidder = types[i] ? waarIsRidder : !waarIsRidder;
      uitspraken.push({ spreker: i, doel: j, vorm: zegRidder ? "ridder" : "schurk" });
    }
  }

  function teken() {
    houder.innerHTML = "";
    uitspraken.forEach(function (u) {
      var p = document.createElement("div");
      p.style.cssText = "background:#f1f5f9;padding:.6rem .8rem;border-radius:8px;";
      p.textContent = namen[u.spreker] + " zegt: \u201C" + namen[u.doel] + " is een " + u.vorm + ".\u201D";
      houder.appendChild(p);
    });
    var rij = document.createElement("div");
    rij.style.cssText = "display:flex;gap:10px;flex-wrap:wrap;";
    for (var i = 0; i < N; i++) {
      var kaart = document.createElement("div");
      kaart.style.cssText = "border:1px solid #cbd5e1;border-radius:10px;padding:8px;text-align:center;min-width:120px;";
      var nm = document.createElement("div"); nm.style.cssText = "font-weight:700;margin-bottom:6px;"; nm.textContent = namen[i];
      kaart.appendChild(nm);
      var btns = document.createElement("div"); btns.style.cssText = "display:flex;gap:6px;justify-content:center;";
      [["Ridder", true], ["Schurk", false]].forEach(function (opt) {
        var kn = document.createElement("button");
        kn.type = "button"; kn.className = "knopje klein"; kn.style.cssText = "min-height:40px;min-width:64px;" + (keuze[i] === opt[1] ? "border-color:#2563eb;color:#2563eb;font-weight:700;" : "");
        kn.textContent = opt[0];
        kn.addEventListener("click", function () { keuze[i] = opt[1]; zetten++; Speelhal.bezig(zetten); teken(); controleer(); });
        btns.appendChild(kn);
      });
      kaart.appendChild(btns);
      rij.appendChild(kaart);
    }
    houder.appendChild(rij);
  }

  function controleer() {
    for (var i = 0; i < N; i++) if (keuze[i] === null) return;
    for (i = 0; i < N; i++) if (keuze[i] !== types[i]) return;
    afgelopen = true;
    meld.textContent = "Precies goed!";
    Speelhal.klaar({ score: Math.max(0, 200 - zetten * 5), tijdMs: Date.now() - startTijd, zetten: zetten, gewonnen: true, detail: "raadsel opgelost" });
  }

  function nieuw() {
    afgelopen = false; startTijd = Date.now(); zetten = 0; meld.textContent = "";
    genereer();
    keuze = new Array(N).fill(null);
    Speelhal.bezig(0); teken();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
